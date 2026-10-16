async function getCollectionProducts(handle) {
  try {
    const res = await fetch(`https://volas.net/collections/${handle}/products.json?limit=250`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.products || [];
  } catch (e) {
    return [];
  }
}

async function analyze() {
  const collections = ['electrics', 'acessories', 'nutritionals', 'pets', 'best-sellers', 'new-arrivals'];
  for (const c of collections) {
    const prods = await getCollectionProducts(c);
    console.log(`\n=================== COLLECTION: ${c} (${prods.length} products) ===================`);
    prods.forEach(p => console.log(`- ${p.title} (handle: ${p.handle})`));
  }
}

analyze();
