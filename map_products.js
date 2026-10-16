async function analyzeAllProducts() {
  const r = await fetch('http://127.0.0.1:9292/products.json?limit=250');
  const d = await r.json();
  const prods = d.products;
  console.log(`Loaded ${prods.length} products from local dev server.`);

  // Fetch volas collections for exact matching
  const volasCols = ['electrics', 'acessories', 'nutritionals', 'pets', 'best-sellers', 'new-arrivals'];
  const volasMap = {};
  for (const c of volasCols) {
    const res = await fetch(`https://volas.net/collections/${c}/products.json?limit=250`);
    const data = await res.json();
    volasMap[c] = (data.products || []).map(p => ({
      title: p.title.replace(/^Volas\s*(\|\s*)?/i, '').trim(),
      handle: p.handle
    }));
  }

  // Now for each of our 82 products, find corresponding Volas product
  const assigned = {
    'electrics': [],
    'acessories': [],
    'nutritionals': [],
    'pets': [],
    'best-sellers': [],
    'new-arrivals': []
  };

  const unassigned = [];

  for (const p of prods) {
    const cleanTitle = p.title.replace(/^(Sollora|Vostara|Vostora|Grabora|Wezza|Olivraa)\s*(\|\s*)?/i, '').trim().toLowerCase();
    
    let matched = false;
    for (const c of volasCols) {
      const inVolas = volasMap[c].some(vp => {
        const vClean = vp.title.toLowerCase();
        return cleanTitle.includes(vClean) || vClean.includes(cleanTitle) || (cleanTitle.split(' ')[0] === vClean.split(' ')[0] && cleanTitle.length > 5);
      });
      if (inVolas) {
        assigned[c].push(p);
        matched = true;
      }
    }
    if (!matched) {
      unassigned.push(p);
    }
  }

  for (const c of volasCols) {
    console.log(`\n=== COLLECTION: ${c} (Matched: ${assigned[c].length}) ===`);
    assigned[c].forEach(p => console.log(`  - ${p.title} (${p.handle})`));
  }

  console.log(`\n=== UNASSIGNED IN VOLAS 6 COLS: ${unassigned.length} ===`);
  unassigned.forEach(p => console.log(`  - ${p.title} (${p.handle})`));
}

analyzeAllProducts();
