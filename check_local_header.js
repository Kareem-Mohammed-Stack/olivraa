async function run() {
  const r = await fetch('http://127.0.0.1:9292/');
  const html = await r.text();
  const headerMatch = html.match(/<header[\s\S]*?<\/header>/i);
  if (headerMatch) {
    const links = [...headerMatch[0].matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)];
    links.forEach(l => {
      const text = l[2].replace(/<[^>]+>/g, '').trim();
      if (text) console.log(`${text} -> ${l[1]}`);
    });
  } else {
    console.log('No header match');
  }
}
run();
