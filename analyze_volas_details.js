async function checkVolas() {
  const r = await fetch('https://volas.net/');
  const html = await r.text();
  
  console.log("=== COLLECTION LINKS ===");
  const colLinks = [...html.matchAll(/href=["'](\/collections\/[^"']+)["']/g)].map(m => m[1]);
  console.log([...new Set(colLinks)]);

  console.log("\n=== NAVIGATION / HEADER LINKS ===");
  // find header or nav
  const headerMatch = html.match(/<header[\s\S]*?<\/header>/i);
  if (headerMatch) {
    const links = [...headerMatch[0].matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)];
    links.forEach(l => {
      const text = l[2].replace(/<[^>]+>/g, '').trim();
      if (text) console.log(`${text} -> ${l[1]}`);
    });
  }

  console.log("\n=== COLLECTION LIST / CATEGORIES SECTION ===");
  // check sections
  const colSectionMatch = html.match(/class=["'][^"']*collection[^"']*["'][\s\S]*?<\/section>/gi);
  if (colSectionMatch) {
    console.log(`Found ${colSectionMatch.length} collection section matches`);
  }
}

checkVolas();
