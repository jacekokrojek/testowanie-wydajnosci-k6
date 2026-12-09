# Modularyzacja

Pisząc testy, bardzo łatwo wpaść w pułapkę kopiowania tych samych wywołań HTTP w wielu plikach — zwłaszcza gdy endpointy są powtarzalne i różnią się tylko parametrami. Nie jest to zgodne z jedną z podstawowych zasad pisania oprogramowania, czyli DRY (Don’t Repeat Yourself), i szybko przekonujemy się, że nie jest to dobre rozwiązanie.

## Funkcje w lokalnym module

Pierwszym rozwiązaniem poprawiającym tzw. reużywalność kodu jest przeniesienie wspólnych fragmentów kodu do funkcji i odpowiednie ich sparametryzowanie. Funkcje możemy zapisać w tym samym skrypcie lub w oddzielnym pliku, tworząc z niego lokalny moduł.

```javascript
// user-api.js
import http from 'k6/http';

const BASE_URL = __ENV.BASE_URL || 'https://api.example.com';

export function getUsers() {
  return http.get(`${BASE_URL}/users`, {
    headers: {
      Authorization: `Bearer ${__ENV.TOKEN}`,
    },
  });
}

export function createUser(payload) {
  return http.post(`${BASE_URL}/users`, JSON.stringify(payload), {
    headers: {
      Authorization: `Bearer ${__ENV.TOKEN}`,
      'Content-Type': 'application/json',
    },
  });
}
```

```javascript
import { getUsers } from './user-api.js';

export default function () {
  getUsers();
}
```

Dzięki temu zabiegowi w przypadku zmiany API nie będziemy musieli zmieniać każdego zapytania, na które zmiana miała wpływ. Przykład pokazuje też możliwość pobrania danych ze zmiennych środowiskowych poprzez obiekt `__ENV`.

## Budowanie klienta API

Rozwiązanie powyżej sprawdza się w wielu przypadkach, jednak widzimy w nim ciągle fragmenty powtarzalnego kodu. Możemy się ich pozbyć, jeśli stworzymy klasę, w której zdefiniujemy wspólne elementy. Jest to często stosowana praktyka, która doprowadzi nas do stworzenia klienta API.

```javascript
import http from 'k6/http';

class UsersApiClient {
  constructor(hostname, token) {
    this.hostname = hostname;
    this.token = token;
    this.baseUrl = `https://${hostname}/admin/realms/sample-app/users`;
    this.headers = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }

  getUsers(query = '') {
    const url = `${this.baseUrl}${query}`;
    const params = { headers: this.headers };
    const res = http.get(url, params);
    console.log(res.body);
    return res;
  }

  createUser(user) {
    const url = this.baseUrl;
    const payload = JSON.stringify(user);
    const params = { headers: this.headers };
    const res = http.post(url, payload, params);
    console.log(res.body);
    return res;
  }
}
```

## Generowanie kodu klienta API

Popularnym sposobem specyfikacji API jest standard OpenAPI. Jeśli testowana przez Ciebie usługa posiada tego typu specyfikację, możesz wygenerować klienta API automatycznie, korzystając z narzędzia [OpenAPI-to-k6](https://github.com/grafana/openapi-to-k6/). 

Do instalacji wykorzystaj komendę:

```
npm install -g @grafana/openapi-to-k6
```

Generowanie do wygenerowania kodu wykorzystaj polecenie

```
openapi-to-k6 open-api.json ./open-api --include-sample-script
```

Z wygenerowanego kodu możesz skorzystać jak pokazuje to poniższy przykład.

```javascript
import { UsersClient } from './users.ts';

const baseUrl = 'https://<IP>/';

export default function () {
  const token = 'TOKEN';
  const realm = 'sample-app';

  const commonRequestParameters = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const usersClient = new UsersClient({ baseUrl, commonRequestParameters });
  const getAdminRealmsRealmUsersResponseData = usersClient.getAdminRealmsRealmUsers(realm);
}
```

## Modularyzacja scenariuszy

Dotychczas dzieliliśmy na pliki pojedyncze funkcje wywołujące API. Ten sam problem pojawia się na wyższym poziomie, gdy test ma **wiele scenariuszy** (`options.scenarios`) — np. osobny scenariusz logowania, osobny pobierania listy użytkowników, osobny sprawdzający role i grupy. Trzymanie wszystkich w jednym pliku szybko robi się nieczytelne, a do tego często chcemy móc uruchomić **jeden konkretny scenariusz osobno** — np. żeby szybko zdebugować sam login, bez odpalania całego testu.

### Jak k6 decyduje, co uruchomić — `exec`, nie `export default`

Zanim rozdzielimy scenariusze na pliki, trzeba zrozumieć jeden mechanizm. W najprostszych skryptach (te, które widziałeś/aś dotychczas) k6 wykonuje funkcję `export default`, bo gdy nie zdefiniujesz `options.scenarios` wcale, k6 i tak tworzy jeden, niejawny scenariusz, którego pole `exec` domyślnie wynosi `'default'` — czyli wskazuje właśnie na domyślny eksport.

Gdy jednak **jawnie** definiujesz `options.scenarios`, każdy scenariusz ma własne pole `exec`, które jest zwykłym stringiem — nazwą funkcji, jaką k6 ma wywołać dla tego scenariusza:

```javascript
export const options = {
  scenarios: {
    login: {
      executor: 'constant-vus',
      vus: 1,
      duration: '30s',
      exec: 'loginScenario', // <- nazwa funkcji do wywołania
    },
  },
};

export function loginScenario() {
  // ...
}
```

Dokumentacja k6 opisuje `exec` wprost jako *"Name of **exported** JS function to execute"* — kluczowe jest słowo "exported". k6 szuka funkcji o tej nazwie **wśród eksportów pliku, który uruchamiasz** (`k6 run <ten-plik>.js`). `export default` nie jest tu w ogóle potrzebny — to tylko wygodny skrót dla najprostszego przypadku (jeden anonimowy scenariusz bez żadnej konfiguracji).

To właśnie ta zasada — "funkcja musi być eksportem uruchamianego pliku" — determinuje, jak trzeba zorganizować pliki ze scenariuszami.

### Wzorzec: scenariusz uruchamialny osobno i składany w całość

Każdy plik scenariusza eksportuje trzy rzeczy: funkcję z logiką, jej konfigurację wykonawczą (executor, vus, duration, exec) oraz **własny** `options.scenarios`, dzięki któremu plik da się uruchomić samodzielnie.

```javascript
// scenarios/login.js
import { check } from 'k6';
import { getToken } from '../lib/keycloak-lib.js';

export function loginScenario() {
  const res = getToken();
  check(res, { 'login: status 200': (r) => r.status === 200 });
}

export const loginScenarioOptions = {
  executor: 'constant-vus',
  vus: 1,
  duration: '30s',
  exec: 'loginScenario',
};

// Dzięki temu ten plik da się uruchomić samodzielnie:
// k6 run scenarios/login.js
export const options = {
  scenarios: {
    login: loginScenarioOptions,
  },
};
```

```javascript
// scenarios/users.js
import { check } from 'k6';
import { getToken, getUsers } from '../lib/keycloak-lib.js';

export function usersScenario() {
  const tokenRes = getToken();
  check(tokenRes, { 'token: status 200': (r) => r.status === 200 });

  const token = tokenRes.json('access_token');
  const res = getUsers(token, 0, 20);
  check(res, { 'users: status 200': (r) => r.status === 200 });
}

export const usersScenarioOptions = {
  executor: 'constant-vus',
  vus: 5,
  duration: '30s',
  exec: 'usersScenario',
};

export const options = {
  scenarios: {
    users: usersScenarioOptions,
  },
};
```

### Składanie scenariuszy w jeden test — re-eksport

Plik główny mógłby wydawać się prosty do napisania — wystarczy zaimportować obie funkcje i obie konfiguracje, prawda? Tu jest pułapka: zwykły `import` **nie wystarczy**.

```javascript
// main.js — TO NIE ZADZIAŁA
import { loginScenario } from './scenarios/login.js';

export const options = {
  scenarios: {
    login: { executor: 'constant-vus', vus: 1, duration: '30s', exec: 'loginScenario' },
  },
};
```

`loginScenario` jest tu zaimportowana i widoczna w kodzie `main.js`, ale **nie jest eksportem `main.js`** — jest tylko lokalnym bindingiem wewnątrz tego modułu. A `exec` wymaga eksportu *uruchamianego pliku*, nie "jakiejkolwiek widocznej w zasięgu funkcji". k6 zgłosi błąd, że nie może znaleźć funkcji `loginScenario`.

Rozwiązanie to **re-eksport** — składnia `export { nazwa } from './plik.js';`, która nie tylko importuje funkcję, ale też od razu czyni ją eksportem bieżącego pliku:

```javascript
// main.js — poprawna wersja
export { loginScenario } from './scenarios/login.js';
export { usersScenario } from './scenarios/users.js';

import { loginScenarioOptions } from './scenarios/login.js';
import { usersScenarioOptions } from './scenarios/users.js';

export const options = {
  scenarios: {
    login: loginScenarioOptions,
    users: usersScenarioOptions,
  },
};
```

Konfiguracje scenariuszy (`loginScenarioOptions`, `usersScenarioOptions`) importujemy normalnie — to zwykłe obiekty, nie funkcje wywoływane przez `exec`, więc nie podlegają temu ograniczeniu.

### Efekt

```bash
k6 run scenarios/login.js          # tylko scenariusz login, osobno — wygodne do debugowania
k6 run scenarios/users.js          # tylko scenariusz users, osobno
k6 run main.js                     # oba scenariusze naraz, jeden spójny test
```

### Alternatywa bez dzielenia na pliki — `--scenario`

Jeśli nie zależy Ci na fizycznym rozdzieleniu kodu na pliki, a jedynie na możliwości uruchomienia pojedynczego scenariusza z już istniejącego, połączonego pliku — k6 ma gotową flagę do tego, bez potrzeby re-eksportów:

```bash
k6 run --scenario login main.js
k6 run --scenario login,users main.js
```

Selekcja zachowuje konfigurację wybranych scenariuszy (executor, obciążenie, tagi) oraz normalny cykl życia testu (`setup()`/`teardown()`), a progi (`thresholds`) odnoszące się do pominiętych scenariuszy są pomijane z ostrzeżeniem. To zwykle wygodniejsze niż osobne pliki, bo zachowuje spójny kontekst całego testu — warto sięgać po fizyczny podział na pliki głównie wtedy, gdy scenariusze są na tyle duże/niezależne, że sama czytelność kodu tego wymaga.
