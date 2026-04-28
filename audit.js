const { chromium } = require('playwright');

const AXE_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.3/axe.min.js';

async function auditPage(page, url) {
  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    
    // Inject axe-core
    await page.addScriptTag({ url: AXE_CDN });
    
    // Run axe analysis
    const results = await page.evaluate(async () => {
      return await new Promise((resolve, reject) => {
        axe.run({}, (error, results) => {
          if (error) reject(error);
          else resolve({
            violations: results.violations,
            passes: results.passes.length,
            incomplete: results.incomplete.length,
            url: results.url
          });
        });
      });
    });
    
    return results;
  } catch (error) {
    console.error(`Error auditing ${url}:`, error.message);
    return null;
  }
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const baseUrl = 'http://localhost:5173';
  const routes = ['/'];
  
  const allResults = [];
  
  for (const route of routes) {
    const url = baseUrl + route;
    console.log(`Auditing ${url}...`);
    const result = await auditPage(page, url);
    if (result) allResults.push(result);
  }
  
  await browser.close();
  
  // Output results
  console.log('\n--- ACCESSIBILITY AUDIT RESULTS ---\n');
  
  let hasSerious = false;
  
  for (const result of allResults) {
    console.log(`URL: ${result.url}`);
    console.log(`  Violations: ${result.violations.length}`);
    console.log(`  Passes: ${result.passes}`);
    console.log(`  Incomplete: ${result.incomplete}`);
    
    if (result.violations.length > 0) {
      console.log('  Issues:');
      for (const violation of result.violations) {
        const level = violation.impact === 'critical' || violation.impact === 'serious' ? 'SERIOUS' : 'MINOR';
        console.log(`    - [${level}] ${violation.id}: ${violation.description}`);
        hasSerious = hasSerious || (violation.impact === 'critical' || violation.impact === 'serious');
      }
    }
    console.log();
  }
  
  process.exit(hasSerious ? 1 : 0);
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
