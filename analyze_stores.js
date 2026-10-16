async function run() {
  try {
    console.log("=== VOLAS COLLECTIONS ===");
    const resCol = await fetch('https://volas.net/collections.json');
    const dataCol = await resCol.json();
    for (const c of dataCol.collections) {
      console.log(`- ${c.title} (handle: ${c.handle}, products: ${c.products_count})`);
    }

    console.log("\n=== VOLAS PRODUCTS ===");
    const resProd = await fetch('https://volas.net/products.json?limit=250');
    const dataProd = await resProd.json();
    console.log(`Total volas products: ${dataProd.products.length}`);
    for (const p of dataProd.products) {
      console.log(`[${p.product_type || 'No Type'}] ${p.title} (tags: ${p.tags})`);
    }

    console.log("\n=== OLIVRAA STORE CHECK ===");
    try {
      const resMy = await fetch('https://olivraa-g1f6uz2c.myshopify.com/collections.json');
      const myCol = await resMy.json();
      console.log(`Olivraa collections count: ${myCol.collections.length}`);
      for (const c of myCol.collections) {
        console.log(`- ${c.title} (handle: ${c.handle}, products: ${c.products_count})`);
      }
    } catch (e) {
      console.log("Could not fetch olivraa collections.json directly:", e.message);
    }

    try {
      const resMyP = await fetch('https://olivraa-g1f6uz2c.myshopify.com/products.json?limit=250');
      const myProd = await resMyP.json();
      console.log(`Olivraa products count: ${myProd.products.length}`);
      for (const p of myProd.products) {
        console.log(`[${p.product_type || 'No Type'}] ${p.title} (id: ${p.id}, handle: ${p.handle})`);
      }
    } catch (e) {
      console.log("Could not fetch olivraa products.json directly:", e.message);
    }
  } catch (err) {
    console.error("Error:", err);
  }
}

run();
