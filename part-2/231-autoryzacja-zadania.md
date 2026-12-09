# Autoryzacja zadania

## Pobranie tokenu dostępu (zadanie wspólne)

* Przygotuj zapytanie POST do endpointa protokołu OpenID Connect w Keycloak, aby uzyskać token umożliwiający dostęp do API.
* W treści żądania prześlij dane zgodnie z wymaganiami
    * Należy wysłać zapytanie POST na adres z atrybutu **token_endpoint**
    * Dane należy przesłać w formacie `application/x-www-form-urlencoded`, 
    * Ustaw "client_id" : "client-pat", "grant_type": "client_credentials" oraz odpowiedni "client_secret" 
    * Aby pobrać secret zaloguj się jako admin/admin, wybieramy realm: sample-app, wybieramy Clients > client-pat > Creadentials, skopiuj Client Secret 

**Kontekst:**
To zapytanie pozwala na uzyskanie tokenu dostępu, który jest niezbędny do autoryzacji wszystkich pozostałych żądań API Keycloak. Token zwracany jest w odpowiedzi jako JSON i powinien zostać umieszczony w nagłówku `Authorization: Bearer {token}` przy kolejnych żądaniach.

## Pobranie listy użytkowników (zadanie wspólne)

* Wykonaj zapytanie GET do endpointa API Keycloak, które pobiera listę wszystkich użytkowników w wybranym realmie.
* W treści żądania prześlij dane zgodnie z wymaganiami
    * Upewnij się, że w żądaniu przesyłasz nagłówek `Authorization` z prawidłowym tokenem dostępu.
    * **Adres URL:** `https://{hostname}/admin/realms/{realm}/users`

## Odświeżanie tokenu (zadanie samodzielne)



## Pobranie listy użytkowników (zadanie samodzielne)

* Wykonaj zapytanie GET do endpointa API Keycloak, które pobiera listę grup i ról
* W treści żądania prześlij dane zgodnie z wymaganiami
    * Upewnij się, że w żądaniu przesyłasz nagłówek `Authorization` z prawidłowym tokenem dostępu.
    * **Adres URL:** `https://{hostname}/admin/realms/{realm}/groups`
    * **Adres URL:** `https://{hostname}/admin/realms/{realm}/roles`

**Kontekst:**
Ta operacja służy do pobrania pełnej listy grup i ról