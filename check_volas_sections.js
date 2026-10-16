async function run() {
  const r = await fetch('https://volas.net/');
  const html = await r.text();
  
  const m = html.match(/class=["'][^"']*categories_home[^"']*["'][\s\S]*?<\/section>/i);
  if (m) {
    console.log("=== CATEGORIES SECTION ON VOLAS HOMEPAGE ===");
    const links = [...m[0].matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)];
    links.forEach(l => {
      console.log(`URL: ${l[1]} | Text: ${l[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`);
    });

    const imgMatches = [...m[0].matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*alt=["']([^"']*)["']/gi)];
    console.log("\n=== IMAGES IN CATEGORIES SECTION ===");
    imgMatches.forEach(im => {
      console.log(`ALT: ${im[2]} | SRC: ${im[1]}`);
    });
  } else {
    console.log("Not found");
  }
}
run();
