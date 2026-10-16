const fs = require('fs');

async function buildFullProductDirectory() {
  const r = await fetch('http://127.0.0.1:9292/products.json?limit=250');
  const d = await r.json();
  const prods = d.products;

  // Exact Volas collections data
  const volasCols = ['electrics', 'acessories', 'nutritionals', 'pets', 'best-sellers', 'new-arrivals'];
  const volasData = {};
  for (const c of volasCols) {
    const res = await fetch(`https://volas.net/collections/${c}/products.json?limit=250`);
    const data = await res.json();
    volasData[c] = (data.products || []).map(p => ({
      title: p.title.replace(/^Volas\s*(\|\s*)?/i, '').trim(),
      handle: p.handle,
      id: p.id
    }));
  }

  // Let's create our comprehensive categorization
  // Primary Categories:
  // 1. Electronics (handle: electrics)
  // 2. Accessories (handle: acessories)
  // 3. Nutritions & Wellness (handle: nutritionals)
  // 4. Pets (handle: pets)
  // Curated / Featured Collections:
  // 5. Best Sellers (handle: best-sellers)
  // 6. New Arrivals (handle: new-arrivals)

  const categorized = {
    electrics: [],
    acessories: [],
    nutritionals: [],
    pets: [],
    'best-sellers': [],
    'new-arrivals': []
  };

  const productCollectionMap = {};

  for (const p of prods) {
    const title = p.title.replace(/^(Sollora|Vostara|Vostora|Grabora|Wezza|Olivraa)\s*(\|\s*)?/i, '').trim();
    const handle = p.handle;
    const tLower = title.toLowerCase();

    const assignedCols = [];

    // Check direct volas membership
    for (const c of volasCols) {
      const match = volasData[c].find(vp => {
        const vClean = vp.title.toLowerCase();
        return tLower.includes(vClean) || vClean.includes(tLower) || vp.handle === handle;
      });
      if (match) {
        assignedCols.push(c);
      }
    }

    // Secondary heuristic categorization for products that might not be in the 6 volas collections:
    // Pets
    if (tLower.includes('pet') || tLower.includes('dog') || tLower.includes('cat') || tLower.includes('feeder') || tLower.includes('grooming')) {
      if (!assignedCols.includes('pets')) assignedCols.push('pets');
    }

    // Nutritions & Wellness
    if (tLower.includes('oil') || tLower.includes('vitamin') || tLower.includes('joint support') || tLower.includes('retinol') || tLower.includes('serum') || tLower.includes('cream') || tLower.includes('sinus') || tLower.includes('liposomal')) {
      if (!assignedCols.includes('nutritionals')) assignedCols.push('nutritionals');
    }

    // Accessories
    if (tLower.includes('necklace') || tLower.includes('airpods') || tLower.includes('jewelry') || tLower.includes('bag') || tLower.includes('ring') || tLower.includes('shoe cover') || tLower.includes('ponytail') || tLower.includes('pendant')) {
      if (!assignedCols.includes('acessories')) assignedCols.push('acessories');
    }

    // Electronics
    if (tLower.includes('electric') || tLower.includes('wireless') || tLower.includes('charger') || tLower.includes('light') || tLower.includes('lamp') || tLower.includes('tv') || tLower.includes('camera') || tLower.includes('speaker') || tLower.includes('blower') || tLower.includes('hair dryer') || tLower.includes('straighten') || tLower.includes('hearing aid') || tLower.includes('fan') || tLower.includes('solder') || tLower.includes('ems') || tLower.includes('laser') || tLower.includes('therapy')) {
      if (!assignedCols.includes('electrics')) assignedCols.push('electrics');
    }

    // Default fallbacks if completely empty:
    if (assignedCols.length === 0) {
      if (tLower.includes('massage') || tLower.includes('pillow') || tLower.includes('posture') || tLower.includes('compression') || tLower.includes('insole') || tLower.includes('board') || tLower.includes('waist') || tLower.includes('lumbar')) {
        assignedCols.push('best-sellers');
        assignedCols.push('electrics');
      } else {
        assignedCols.push('best-sellers');
      }
    }

    productCollectionMap[p.id] = {
      id: p.id,
      title: p.title,
      cleanTitle: title,
      handle: p.handle,
      collections: assignedCols,
      image: p.images && p.images.length > 0 ? p.images[0].src : ''
    };

    assignedCols.forEach(col => {
      if (categorized[col]) categorized[col].push(p);
    });
  }

  console.log("=== COLLECTION SUMMARY ===");
  for (const c of volasCols) {
    console.log(`${c}: ${categorized[c].length} products`);
  }

  fs.writeFileSync('product_collection_map.json', JSON.stringify({
    collections: volasCols,
    counts: {
      electrics: categorized.electrics.length,
      acessories: categorized.acessories.length,
      nutritionals: categorized.nutritionals.length,
      pets: categorized.pets.length,
      'best-sellers': categorized['best-sellers'].length,
      'new-arrivals': categorized['new-arrivals'].length
    },
    products: productCollectionMap
  }, null, 2));

  console.log("Wrote product_collection_map.json successfully.");
}

buildFullProductDirectory();
