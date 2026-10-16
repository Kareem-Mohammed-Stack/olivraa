async function testUrl(path) {
  const r = await fetch('http://127.0.0.1:9292' + path);
  console.log(`URL: ${path} | Status: ${r.status}`);
  const html = await r.text();
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1];
  console.log(`  Title: ${title ? title.trim() : 'None'}`);
  const hasEmpty = html.includes('collection--empty');
  console.log(`  Has empty state: ${hasEmpty}`);
  const cardCount = (html.match(/class=["'][^"']*card-wrapper[^"']*["']/g) || []).length;
  console.log(`  Rendered cards: ${cardCount}`);
}

async function run() {
  await testUrl('/collections/electrics');
  await testUrl('/collections/health-wellness');
  await testUrl('/collections/all');
}
run();
