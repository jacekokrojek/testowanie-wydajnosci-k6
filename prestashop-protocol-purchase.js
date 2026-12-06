import http from 'k6/http';
import { check } from 'k6';
import { parseHTML } from 'k6/html';

const BASE_URL = (__ENV.BASE_URL || 'http://52.59.132.57:8001').replace(/\/$/, '');
const PRODUCT_PATH = __ENV.PRODUCT_PATH || '/fr/6-mug-the-best-is-yet-to-come.html';
const PRODUCT_ID = __ENV.PRODUCT_ID || '6';
const PRODUCT_NAME = __ENV.PRODUCT_NAME || 'Mug The best is yet to come';
const FULL_CHECKOUT = __ENV.FULL_CHECKOUT === 'true';
const PLACE_ORDER = __ENV.PLACE_ORDER === 'true';
const PAYMENT_MODULE = __ENV.PAYMENT_MODULE || 'ps_cashondelivery';

export const options = {
  scenarios: {
    checkout_smoke: {
      executor: 'shared-iterations',
      vus: Number(__ENV.VUS || 1),
      iterations: Number(__ENV.ITERATIONS || 1),
      maxDuration: '3m',
    },
  },
  thresholds: {
    checks: ['rate>0.99'],
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<3000'],
  },
};

function params(step, referer) {
  return {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Accept-Language': 'fr-FR,fr;q=0.9',
      Referer: referer,
    },
    tags: { flow: 'purchase', step },
  };
}

function passed(response, name, predicate) {
  return check(response, { [name]: predicate });
}

export default function () {
  if (PLACE_ORDER && !FULL_CHECKOUT) {
    check(false, { 'PLACE_ORDER requires FULL_CHECKOUT=true': () => false });
    return;
  }

  const homeUrl = `${BASE_URL}/fr/`;
  const productUrl = `${BASE_URL}${PRODUCT_PATH}`;
  const home = http.get(homeUrl, params('home', BASE_URL));
  if (!passed(home, 'store home responds', (response) => response.status === 200)) return;

  const product = http.get(productUrl, params('product', homeUrl));
  if (!passed(product, 'selected product is available', (response) =>
    response.status === 200 && response.body.includes(PRODUCT_NAME))) return;

  const productDocument = parseHTML(product.body);
  const productForm = productDocument.find('form#add-to-cart-or-refresh');
  const productToken = productForm.find('input[name="token"]').attr('value') || '';
  const productQuantity = productForm.find('input[name="qty"]').attr('value') || '1';
  if (!check(productToken, { 'product security token is present': (token) => Boolean(token) })) return;

  const addToCart = http.post(`${BASE_URL}/fr/panier`, {
    token: productToken,
    id_product: PRODUCT_ID,
    id_customization: '0',
    qty: productQuantity,
    add: '1',
    action: 'update',
  }, {
    ...params('add_to_cart', productUrl),
    headers: {
      ...params('add_to_cart', productUrl).headers,
      'X-Requested-With': 'XMLHttpRequest',
      Accept: 'application/json, text/javascript, */*; q=0.01',
    },
  });
  if (!passed(addToCart, 'product added to cart', (response) =>
    response.status === 200 && response.body.includes('"success":true') &&
    response.body.includes(`"id_product":${PRODUCT_ID}`))) return;

  const cartUrl = `${BASE_URL}/fr/panier?action=show`;
  const cart = http.get(cartUrl, params('cart', productUrl));
  if (!passed(cart, 'cart contains selected product', (response) =>
    response.status === 200 && response.body.includes(PRODUCT_NAME))) return;

  if (!FULL_CHECKOUT) return;

  const checkoutUrl = `${BASE_URL}/fr/commande`;
  const checkout = http.get(checkoutUrl, params('checkout', cartUrl));
  if (!passed(checkout, 'guest checkout is available', (response) =>
    response.status === 200 && response.body.includes('customer-form'))) return;

  const emailBase = __ENV.TEST_EMAIL || 'k6.checkout@example.invalid';
  const email = emailBase.replace('@', `-${Date.now()}-vu${__VU}-iter${__ITER}@`);
  const guest = http.post(checkoutUrl, {
    firstname: 'Test',
    lastname: 'Client',
    email,
    psgdpr: '1',
    customer_privacy: '1',
    submitCreate: '1',
    continue: '1',
  }, params('guest_details', checkoutUrl));
  if (!passed(guest, 'guest details accepted', (response) =>
    response.status === 200 && response.body.includes('address1'))) return;

  const guestDocument = parseHTML(guest.body);
  const addressToken = guestDocument.find('input[name="token"]').first().attr('value') || '';
  if (!check(addressToken, { 'checkout security token is present': (token) => Boolean(token) })) return;

  const address = http.post(`${checkoutUrl}?id_address=0`, {
    back: '',
    token: addressToken,
    firstname: 'Test',
    lastname: 'Client',
    company: '',
    vat_number: '',
    address1: __ENV.TEST_ADDRESS || '1 Test Street',
    address2: '',
    postcode: __ENV.TEST_POSTCODE || '75001',
    city: __ENV.TEST_CITY || 'Paris',
    id_country: __ENV.COUNTRY_ID || '8',
    phone: '',
    saveAddress: 'delivery',
    use_same_address: '1',
    submitAddress: '1',
    'confirm-addresses': '1',
  }, params('address', checkoutUrl));
  if (!passed(address, 'address accepted and delivery options loaded', (response) =>
    response.status === 200 && response.body.includes('delivery_option['))) return;

  const deliveryDocument = parseHTML(address.body);
  const deliveryChoice = deliveryDocument.find('input[name^="delivery_option["]').first();
  const deliveryField = deliveryChoice.attr('name') || '';
  const deliveryValue = deliveryChoice.attr('value') || '';
  if (!check(deliveryField && deliveryValue, {
    'default delivery option is available': (available) => Boolean(available),
  })) return;

  const delivery = http.post(checkoutUrl, {
    [deliveryField]: deliveryValue,
    delivery_message: '',
    confirmDeliveryOption: '1',
  }, params('delivery', checkoutUrl));
  if (!passed(delivery, 'payment options are available', (response) =>
    response.status === 200 && response.body.includes(`/module/${PAYMENT_MODULE}/validation`))) return;

  if (!PLACE_ORDER) return;

  const paymentDocument = parseHTML(delivery.body);
  const paymentAction = paymentDocument
    .find(`form[action*="/module/${PAYMENT_MODULE}/validation"]`)
    .attr('action');
  if (!check(paymentAction, { 'configured payment module is present': (action) => Boolean(action) })) return;

  const order = http.post(paymentAction, null, params('place_order', checkoutUrl));
  passed(order, 'order confirmation is shown', (response) =>
    response.status === 200 && /page-order-confirmation|order-confirmation/i.test(response.body));
}