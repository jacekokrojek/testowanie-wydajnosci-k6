import http from 'k6/http';
import { sleep, check, group } from 'k6';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';
import { SharedArray } from 'k6/data';

const sharedData = new SharedArray('Shared URLs', function () {
  const data = papaparse.parse(open('sitemap.csv'), { header: true }).data;
  return data;
});

export const options = {
  stages: [
    { target: 1, duration: "1s" },
    { target: 1, duration: "15s" },
  ],
};

export default function () {

  let response;
  let token;
  let product_id, product_name;
  const groups = {};

  group('page_1 - http://18.156.71.225:8001/', function () {

    response = http.get('http://18.156.71.225:8001/');
    check(response, { "status is 200": (res) => res.status === 200 });

  })

  group('page_2 - http://18.156.71.225:8001/fr/product_link', function () {

    const rand = Math.floor(Math.random() * sharedData.length);
    response = http.get('http://18.156.71.225:8001/fr/' + sharedData[rand].url_path);
    check(response, { "status is 200": (res) => res.status === 200 });

    product_name = response.html().find('h1').text();
    token = response.html().find('input[name="token"]').attr('value');
    product_id = response.html().find('input[name="id_product"]').attr('value');
    response.html().find('[name^="group"]').toArray().forEach(g => {
      const name = g.attr('name');
      if (g.is('select')) {
        groups[name] = g.find('option').first().attr('value');
      } else if (g.attr('checked') !== undefined) {
        groups[name] = g.attr('value');
      }
    });
    console.log(groups)

  })

  group('page_3 - http://18.156.71.225:8001/fr/add_to_cart', function () {

    response = http.get(
      'http://18.156.71.225:8001/fr/module/blockwishlist/action?action=getAllWishlist',
      {
        headers: {
          Accept: '*/*',
          'Accept-Encoding': 'gzip, deflate',
          'Accept-Language': 'en-US,en;q=0.9,pl;q=0.8,es;q=0.7,it;q=0.6,de;q=0.5',
          Connection: 'keep-alive',
          Host: '18.156.71.225:8001',
          Referer: 'http://18.156.71.225:8001/fr/1-hummingbird-printed-t-shirt.html',
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36',
        },
      }
    )

    response = http.get(
      'http://18.156.71.225:8001/fr/module/productcomments/CommentGrade?id_products%5B%5D=2&id_products%255B%255D=2',
      {
        headers: {
          Accept: '*/*',
          'Accept-Encoding': 'gzip, deflate',
          'Accept-Language': 'en-US,en;q=0.9,pl;q=0.8,es;q=0.7,it;q=0.6,de;q=0.5',
          Connection: 'keep-alive',
          Host: '18.156.71.225:8001',
          Referer: 'http://18.156.71.225:8001/fr/1-hummingbird-printed-t-shirt.html',
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36',
          'X-Requested-With': 'XMLHttpRequest',
        },
      }
    )

    response = http.post(
      'http://18.156.71.225:8001/fr/panier',
      {
        token: token,
        id_product: `${product_id}`,
        id_customization: '0',
        ...groups,
        qty: '1',
        add: '1',
        action: 'add',
      },
      {
        headers: {
          Accept: 'application/json, text/javascript, */*; q=0.01',
          'Accept-Encoding': 'gzip, deflate',
          'Accept-Language': 'en-US,en;q=0.9,pl;q=0.8,es;q=0.7,it;q=0.6,de;q=0.5',
          Connection: 'keep-alive',
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          Host: '18.156.71.225:8001',
          Origin: 'http://18.156.71.225:8001',
          Referer: 'http://18.156.71.225:8001/fr/1-hummingbird-printed-t-shirt.html',
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36',
          'X-Requested-With': 'XMLHttpRequest',
        },
      }
    )

    response = http.post(
      'http://18.156.71.225:8001/fr/module/ps_shoppingcart/ajax',
      {
        id_customization: '0',
        id_product_attribute: '1',
        id_product: `${product_id}`,
        action: 'add-to-cart',
      },
      {
        headers: {
          Accept: '*/*',
          'Accept-Encoding': 'gzip, deflate',
          'Accept-Language': 'en-US,en;q=0.9,pl;q=0.8,es;q=0.7,it;q=0.6,de;q=0.5',
          Connection: 'keep-alive',
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          Host: '18.156.71.225:8001',
          Origin: 'http://18.156.71.225:8001',
          Referer: 'http://18.156.71.225:8001/fr/1-hummingbird-printed-t-shirt.html',
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36',
          'X-Requested-With': 'XMLHttpRequest',
        },
      }
    )
  })

  group('page_4 - http://18.156.71.225:8001/fr/panier?action=show', function () {
    response = http.get('http://18.156.71.225:8001/fr/panier?action=show', {
      headers: {
        Accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate',
        'Accept-Language': 'en-US,en;q=0.9,pl;q=0.8,es;q=0.7,it;q=0.6,de;q=0.5',
        Connection: 'keep-alive',
        Host: '18.156.71.225:8001',
        Referer: 'http://18.156.71.225:8001/fr/1-hummingbird-printed-t-shirt.html',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36',
      },
    })

    check(response, {
      "Koszyk zawiera nazwę produktu": (r) => r.body.includes(product_name)
    });

    response = http.get(
      'http://18.156.71.225:8001/fr/module/blockwishlist/action?action=getAllWishlist',
      {
        headers: {
          Accept: '*/*',
          'Accept-Encoding': 'gzip, deflate',
          'Accept-Language': 'en-US,en;q=0.9,pl;q=0.8,es;q=0.7,it;q=0.6,de;q=0.5',
          Connection: 'keep-alive',
          Host: '18.156.71.225:8001',
          Referer: 'http://18.156.71.225:8001/fr/panier?action=show',
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36',
        },
      }
    )
  })

  // Automatically added sleep
  sleep(1)

}
