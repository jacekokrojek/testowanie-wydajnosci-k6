import http from 'k6/http';
import { check } from 'k6';
import { authorize } from './122-zapytania-zadania.js';

const hostname = __ENV.HOSTNAME;
const baseUrl = __ENV.BASE_URL || `https://${hostname}/`;
const realm = __ENV.REALM || 'sample-app';

const endpoints = ['/users', '/groups', '/roles'];

export function setup() {
	return { token: authorize(hostname) };
}

export default function ({ token }) {
	const endpoint = endpoints[Math.floor(Math.random() * endpoints.length)];
	const response = http.get(
		`${baseUrl.replace(/\/+$/, '')}/admin/realms/${realm}${endpoint}`,
		{
			headers: {
				Authorization: `Bearer ${token}`,
			},
		},
	);

	if (response.status !== 200) {
		console.error(`GET ${endpoint} returned HTTP ${response.status}`);
	}

	check(response, {
		[`GET ${endpoint} returns 200`]: (result) => result.status === 200,
	});
}