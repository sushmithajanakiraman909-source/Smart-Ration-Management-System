
const db = require('./database');

// Insert sample ration shop
const insertShop = db.prepare(`
  INSERT OR IGNORE INTO shops
  (shop_name, shop_code, address, district)
  VALUES (?, ?, ?, ?)
`);

insertShop.run(
  'Smart Ration Shop',
  'RSH001',
  'Main Road, Chennai',
  'Chennai'
);

// Insert sample products
const insertProduct = db.prepare(`
  INSERT OR IGNORE INTO products
  (product_name, price, unit)
  VALUES (?, ?, ?)
`);

const products = [
  ['Rice', 0, 'kg'],
  ['Wheat', 0, 'kg'],
  ['Sugar', 25, 'kg'],
  ['Palm Oil', 25, 'litre'],
  ['Toor Dal', 30, 'kg']
];

for (const product of products) {
  insertProduct.run(...product);
}

// Insert sample stock
const shop = db.prepare(
  'SELECT id FROM shops WHERE shop_code = ?'
).get('RSH001');

const allProducts = db.prepare(
  'SELECT id FROM products'
).all();

const insertStock = db.prepare(`
  INSERT OR IGNORE INTO stock
  (shop_id, product_id, quantity)
  VALUES (?, ?, ?)
`);

for (const product of allProducts) {
  insertStock.run(shop.id, product.id, 100);
}

console.log('Sample ration shop, products and stock inserted!');
