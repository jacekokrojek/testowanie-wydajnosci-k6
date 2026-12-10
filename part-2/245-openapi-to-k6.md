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
import { KeycloakAdminRESTAPIClient } from './open-api/keycloakAdminRESTAPI.ts';

export default function () {
  
  const baseUrl = 'https://<IP>/';
  const accessToken = 'TOKEN';
  const realm = 'sample-app';

  const keycloakClient = new KeycloakAdminRESTAPIClient({
    baseUrl,
    commonRequestParameters: {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }
  });

  const { response, data: users } = keycloakClient.getAdminRealmsRealmUsers(realm, { max: 10 });
  users.forEach((u) => console.log(`${u.username} (${u.email})`));
}
```
