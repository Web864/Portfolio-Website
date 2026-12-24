import products, { getProductStats, findProduct } from './products';
import routes from '../config/routes.json';

test('there are eight products with unique slugs and a route each', () => {
  expect(products).toHaveLength(8);
  expect(new Set(products.map((p) => p.slug)).size).toBe(8);
  products.forEach((p) => expect(routes.some((r) => r.path === `/products/${p.slug}`)).toBe(true));
});

test('stats are computed from the data', () => {
  const s = getProductStats();
  expect(s.total).toBe(8);
  expect(s.published).toBe(products.filter((p) => ['Live', 'Beta'].includes(p.status) && p.liveUrl).length);
  expect(findProduct('nutriai').name).toBe('NutriAI');
});

test('no private repository URLs or secrets in product data', () => {
  const text = JSON.stringify(products);
  expect(text).not.toMatch(/github\.com\/Web864/i);
  expect(text).not.toMatch(/api[_-]?key|sk_live|BEGIN PRIVATE|DATABASE_URL/i);
});
