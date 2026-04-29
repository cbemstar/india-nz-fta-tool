import { NextResponse } from "next/server";

// Required for `output: "export"` builds. These endpoints won't be callable on
// GitHub Pages, but we keep build-time compatibility.
export const dynamic = "force-static";
export const revalidate = false;

interface SerperResult {
  title?: string;
  link?: string;
  snippet?: string;
  position?: number;
}

function getDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function buildSerperQuery(rawQuery: string, template: string | null): string {
  const query = rawQuery.trim();
  switch (template) {
    case "bare":
      return query;
    case "nz_buy":
      return `${query} buy New Zealand`;
    case "nz_competitors":
    default:
      return `${query} NZ online store competitors`;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query")?.trim();
  const template = searchParams.get("template");
  const apiKey = process.env.SERPER_API_KEY;

  if (!query) {
    return NextResponse.json({ status: "error", message: "Missing query." }, { status: 400 });
  }

  if (!apiKey) {
    return NextResponse.json({
      status: "not_configured",
      message:
        "Live competitor search needs SERPER_API_KEY. The app will not fabricate competitor data without an API key.",
      competitors: [],
    });
  }

  const serperQuery = buildSerperQuery(query, template);

  const response = await fetch("https://google.serper.dev/search", {
    method: "POST",
    headers: {
      "X-API-KEY": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      q: serperQuery,
      gl: "nz",
      hl: "en",
      num: 10,
    }),
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    return NextResponse.json(
      {
        status: "error",
        message: `Serper request failed with ${response.status}.`,
        competitors: [],
      },
      { status: 502 },
    );
  }

  const payload = (await response.json()) as { organic?: SerperResult[] };
  const seenDomains = new Set<string>();
  const competitors = (payload.organic ?? [])
    .map((item) => ({
      title: item.title ?? "Untitled result",
      url: item.link ?? "",
      domain: item.link ? getDomain(item.link) : "",
      snippet: item.snippet ?? "",
      position: item.position ?? null,
      source: "Serper.dev Google SERP",
    }))
    .filter((item) => {
      if (!item.url || !item.domain || seenDomains.has(item.domain)) {
        return false;
      }

      seenDomains.add(item.domain);
      return true;
    });

  return NextResponse.json({
    status: "live",
    query,
    serperQuery,
    template: template ?? "nz_competitors",
    checkedAt: new Date().toISOString(),
    competitors,
  });
}
