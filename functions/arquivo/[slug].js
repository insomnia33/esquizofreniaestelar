/**
 * Cloudflare Pages Function — Dynamic OpenGraph Previews for /arquivo/<slug>
 * Serves rich meta tags (title, description, cover image) to social crawlers
 * while redirecting human browsers seamlessly into the portal modal reader.
 */
export async function onRequestGet(context) {
  const slug = context.params.slug;
  const origin = new URL(context.request.url).origin;

  const [indexRes, catalogRes] = await Promise.all([
    context.env.ASSETS.fetch(new URL('/index.html', origin)),
    context.env.ASSETS.fetch(new URL('/catalog.json', origin))
  ]);

  let html = await indexRes.text();
  try {
    const catalog = await catalogRes.json();
    const item = (catalog.items || []).find(
      (i) => (i.slug === slug || i.id === slug) && (!i.status || i.status === 'published')
    );

    if (item) {
      const escAttr = (v) => String(v || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

      const title = `${item.title} — Esquizofrenia Estelar`;
      const desc = item.summary || 'Os Arquivos do Multiverso — por Insomnia.';
      const img = item.coverImage
        ? `${origin}/${item.coverImage.replace(/^\/+/, '')}`
        : `${origin}/images/conselho_solar_01.webp`;

      html = html
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escAttr(title)}</title>`)
        .replace(/(property="og:title"\s+content=")[^"]*(")/i, `$1${escAttr(title)}$2`)
        .replace(/(property="og:description"\s+content=")[^"]*(")/i, `$1${escAttr(desc)}$2`)
        .replace(/(property="og:image"\s+content=")[^"]*(")/i, `$1${escAttr(img)}$2`)
        .replace(/(name="description"\s+content=")[^"]*(")/i, `$1${escAttr(desc)}$2`);
    }
  } catch (e) {
    // Fallback gracefully to default index.html meta tags
  }

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300'
    }
  });
}
