async function run() {
  const allRes = await fetch('https://volas.net/products.json?limit=250');
  const allData = await allRes.json();
  const allProds = allData.products;

  const collections = ['electrics', 'acessories', 'nutritionals', 'pets', 'best-sellers', 'new-arrivals'];
  const colMap = {};
  for (const c of collections) {
    const res = await fetch(`https://volas.net/collections/${c}/products.json?limit=250`);
    const d = await res.json();
    colMap[c] = new Set((d.products || []).map(p => p.id));
  }

  const inAnyCollection = new Set();
  for (const c of collections) {
    for (const id of colMap[c]) {
      inAnyCollection.add(id);
    }
  }

  console.log(`Total products: ${allProds.length}`);
  console.log(`Products in at least one of the 6 collections: ${inAnyCollection.size}`);
  
  const notInAny = allProds.filter(p => !inAnyCollection.has(p.id));
  console.log(`Products not in any of the 6 collections: ${notInAny.length}`);
  notInAny.forEach(p => console.log(`- ${p.title} (${p.handle})`));
}
run();
