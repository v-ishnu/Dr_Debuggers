import { getHostingCategories, getHostingProducts, getHostingProduct, validateHostingUrl, getSafeHostingUrl, formatStartingPrice } from '../src/services/hosting.js';
import { hostingCategories, HOSTING_BASE_URL } from '../src/data/hosting-services.js';
import { services } from '../src/data/services.js';
import { techCapabilities } from '../src/data/techStack.js';
import { seoRoutes } from '../src/lib/seo.js';

async function runTests() {
  console.log('--- STARTING VERIFICATION TESTS ---');

  // Test 1: Data integrity
  console.log(`1. Categories count: ${hostingCategories.length}`);
  if (hostingCategories.length !== 6) throw new Error('Expected 6 categories');

  const allProds = hostingCategories.flatMap(c => c.products);
  console.log(`2. Verified products count: ${allProds.length}`);
  if (allProds.length < 10) throw new Error('Expected at least 10 products');

  // Test 2: URL safety
  for (const prod of allProds) {
    if (!validateHostingUrl(prod.url)) {
      throw new Error(`Product ${prod.name} has invalid or unsafe URL: ${prod.url}`);
    }
  }
  console.log('3. All product URLs validated strictly to hosting.drdebuggers.com: PASS');

  // Test 3: Open redirect protection
  const maliciousUrls = [
    'https://evil.com/phishing',
    'http://attacker.com/hosting.drdebuggers.com',
    'javascript:alert(1)',
    'https://hosting.drdebuggers.com.evil.com'
  ];
  for (const url of maliciousUrls) {
    if (validateHostingUrl(url)) {
      throw new Error(`Malicious URL passed validation: ${url}`);
    }
    const safe = getSafeHostingUrl(url);
    if (safe !== HOSTING_BASE_URL) {
      throw new Error(`Malicious URL did not fallback safely: ${safe}`);
    }
  }
  console.log('4. Open-redirect and domain injection protection: PASS');

  // Test 4: Service layer functions
  const cats = await getHostingCategories();
  if (cats.length !== 6) throw new Error('getHostingCategories failed');

  const srvProds = await getHostingProducts('servers');
  if (srvProds.length !== 3) throw new Error('getHostingProducts("servers") failed');

  const p = await getHostingProduct('srv_linux_vps');
  if (!p || p.name !== 'Linux VPS (SSD & NVMe)') throw new Error('getHostingProduct failed');
  console.log('5. Service layer query interfaces: PASS');

  // Test 5: services.js integration
  const hostSvc = services.find(s => s.code === 'SVC_HST');
  if (!hostSvc || hostSvc.id !== '07') throw new Error('SVC_HST missing in services.js');
  console.log('6. Homepage services integration (SVC_HST id:07): PASS');

  // Test 6: techStack.js integration
  const devops = techCapabilities.find(t => t.code === 'CAP_04');
  if (!devops) throw new Error('CAP_04 missing in techStack.js');
  console.log('7. Technical capabilities matrix integration: PASS');

  // Test 7: seo.js integration
  const servicesSeo = seoRoutes['/services'];
  const hasHostingSeo = servicesSeo.structuredData['@graph'][0].itemListElement.some(
    item => item.item.name === 'Hosting & Cloud Infrastructure'
  );
  if (!hasHostingSeo) throw new Error('Hosting service missing in /services SEO structured data');
  console.log('8. SEO Schema.org structured data integration: PASS');

  console.log('--- ALL AUTOMATED VERIFICATION TESTS PASSED ---');
}

runTests().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
