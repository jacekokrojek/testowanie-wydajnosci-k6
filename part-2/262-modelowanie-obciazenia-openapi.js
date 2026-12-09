import { check } from 'k6';
import { authorize } from './122-zapytania-zadania.js';
import { KeycloakAdminRESTAPIClient } from '../resources/keycloak-latest/keycloakAdminRESTAPI.ts';

const hostname = __ENV.HOSTNAME;
const baseUrl = __ENV.BASE_URL || `https://${hostname}/`;
const realm = __ENV.REALM || 'sample-app';

export function setup() {
  return { token: authorize(hostname) };
}

function createKeycloakClient(token) {
  const commonRequestParameters = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  return new KeycloakAdminRESTAPIClient({
    baseUrl,
    commonRequestParameters,
  });
}

function createEndpointRequests(client) {
  return [
    {
      name: '/groups',
      request: () => client.getAdminRealmsRealmGroups(realm, {}),
    },
    {
      name: '/roles',
      request: () => client.getAdminRealmsRealmRoles(realm, {}),
    },
    {
      name: '/clients',
      request: () => client.getAdminRealmsRealmUsers(realm, {}),
    },
  ];
}

function selectRandomEndpoint(endpointRequests) {
  const randomIndex = Math.floor(Math.random() * endpointRequests.length);
  return endpointRequests[randomIndex];
}

function checkEndpointResponse(endpointName, response) {
  if (response.status !== 200) {
    console.error(`GET ${endpointName} returned HTTP ${response.status}`);
  }

  check(response, {
    [`GET ${endpointName} returns 200`]: (result) => result.status === 200,
  });
}

let endpointRequests;

export default function ({ token }) {
  if (!endpointRequests) {
    const client = createKeycloakClient(token);
    endpointRequests = createEndpointRequests(client);
  }

  const selectedEndpoint = selectRandomEndpoint(endpointRequests);
  const endpointResult = selectedEndpoint.request();
  checkEndpointResponse(selectedEndpoint.name, endpointResult.response);
}