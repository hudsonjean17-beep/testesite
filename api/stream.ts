export const runtime = "edge";

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Accept-Language": "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7"
};

function formatSlug(title: string) {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .trim();
}

async function getRealSlug(animeName: string, season: number): Promise<string | null> {
  try {
    const html = await fetch("https://animesonlinecc.to/temporada/", {
      headers: HEADERS,
      cache: "no-cache",
    }).then((r) => r.text());

    const regex = /<h3[^>]*>(.*?)<\/h3>/gi;
    let match;

    while ((match = regex.exec(html)) !== null) {
      const text = match[1].trim();
      const tempMatch = text.match(/^(.+?)\s+(\d+)\s+Temporada Online$/i);
      if (!tempMatch) continue;

      const foundName = tempMatch[1];
      const foundSeason = Number(tempMatch[2]);

      if (
        foundSeason === season &&
        foundName.toLowerCase().includes(
          animeName
            .toLowerCase()
            .replace(/season|temporada/gi, "")
            .trim()
        )
      ) {
        return foundName
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-")
          .trim() + "-" + season;
      }
    }

    return null;
  } catch (e) {
    console.error("Erro ao buscar slug:", e);
    return null;
  }
}

function extractFirstIframe(html: string): string | null {
  const iframeRegex = /<iframe[^>]+src=["']([^"']+)["']/i;
  const m = html.match(iframeRegex);
  if (m) return m[1];
  return null;
}

function extractVideoSrc(html: string): string | null {
  const videoRegex = /<video[^>]*>.*?<source[^>]+src=["']([^"']+)["']/is;
  const m = html.match(videoRegex);
  if (m) return m[1];
  const videoDirect = html.match(/<video[^>]+src=["']([^"']+)["']/i);
  if (videoDirect) return videoDirect[1];
  return null;
}

function extractScriptPlayer(html: string): string | null {
  // tenta capturar scripts conhecidos ou hosts externos usados como player
  const scriptRegex = /<script[^>]+src=["']([^"']*(holahupa|blogger|player|cdn|storage|holahupa|vikiscript)[^"']*)["']/i;
  const m = html.match(scriptRegex);
  if (m) return m[1];
  return null;
}

export default async function handler(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const title = searchParams.get("title");
    const episode = searchParams.get("ep");
    const season = Number(searchParams.get("season")) || 1;

    if (!title || !episode) {
      return new Response(JSON.stringify({ error: "Parâmetros inválidos." }), {
        status: 400,
      });
    }

    let slug = await getRealSlug(title, season);
    if (!slug) slug = formatSlug(title + " " + season);

    const videoUrl = `https://animesonlinecc.to/episodio/${slug}-episodio-${episode}/`;

    // Busca a página do episódio
    const res = await fetch(videoUrl, { headers: HEADERS });
    if (!res.ok) {
      return new Response(JSON.stringify({
        error: "Erro ao buscar página do episódio",
        status: res.status,
        attempted: videoUrl
      }), { status: 502 });
    }
    const html = await res.text();

    // Tenta extrair iframe (mais comum)
    let player = extractFirstIframe(html);

    // fallback: tag <video> <source>
    if (!player) player = extractVideoSrc(html);

    // fallback: scripts de player (holahupa, blogger, cdn, etc.)
    if (!player) player = extractScriptPlayer(html);

    if (!player) {
      // retorno com um trecho do HTML para debug (cuidado com tamanho)
      const headSnippet = html.slice(0, 2000);
      return new Response(
        JSON.stringify({
          error: "Player não encontrado. O HTML pode ter mudado.",
          attempted: videoUrl,
          hint_snippet: headSnippet
        }),
        { status: 404 }
      );
    }

    // normaliza URL relativa
    try {
      player = new URL(player, videoUrl).toString();
    } catch (_) {}

    return new Response(
      JSON.stringify({
        ok: true,
        slug,
        episode,
        season,
        player,
        source: videoUrl,
      }),
      { status: 200 }
    );
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}