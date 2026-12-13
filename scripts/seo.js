// Runs on Netlify at build time. Writes sitemap.xml and robots.txt with your real address.
const fs = require('fs'), path = require('path');
const {PRODUCTS} = require('../site/assets/catalog.js');
const base = (process.env.URL || '').replace(/\/$/, '');
const out = f => path.join(__dirname, '../site', f);
let robots = 'User-agent: *\nDisallow: /order.html\nDisallow: /card.html\n';
if (base) {
  const urls = ['/', '/shop.html', '/customize.html', '/categories.html', '/terms.html', '/privacy.html', '/refunds.html',
    ...PRODUCTS.map(p => '/product.html?p=' + p.id)];
  fs.writeFileSync(out('sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(u => `<url><loc>${base}${u.replace(/&/g, '&amp;')}</loc></url>`).join('\n') + '\n</urlset>\n');
  robots += `Sitemap: ${base}/sitemap.xml\n`;
}
fs.writeFileSync(out('robots.txt'), robots);
