import { NextResponse } from "next/server";
import { fxBaseline } from "@/data/market-context";

// Required for `output: "export"` builds. These API routes won't be callable on
// GitHub Pages, but we still need them to be "static-export compatible" so
// `next build` can finish and produce the `out/` folder.
export const dynamic = "force-static";
export const revalidate = false;

interface FrankfurterResponse {
  amount?: number;
  base?: string;
  date?: string;
  rates?: Record<string, number>;
}

/**
 * Live INR/NZD spot rate via Frankfurter v2 (no API key, ECB-derived).
 * Falls back to the baseline when the upstream is unreachable so the UI never
 * fabricates a rate.
 */
export async function GET() {
  try {
    const upstream = await fetch(`${fxBaseline.freeApi.baseEndpoint}/latest?from=NZD&to=INR`, {
      next: { revalidate: 60 * 60 * 6 },
    });

    if (!upstream.ok) {
      throw new Error(`Frankfurter responded ${upstream.status}`);
    }

    const payload = (await upstream.json()) as FrankfurterResponse;
    const inrPerNzd = payload.rates?.INR;

    if (!inrPerNzd || !Number.isFinite(inrPerNzd) || inrPerNzd <= 0) {
      throw new Error("Frankfurter returned no INR rate");
    }

    return NextResponse.json({
      status: "live",
      provider: fxBaseline.freeApi.name,
      providerUrl: fxBaseline.freeApi.url,
      asOf: payload.date ?? new Date().toISOString().slice(0, 10),
      inrPerNzd,
      nzdPerInr: 1 / inrPerNzd,
      baseline: {
        spotInrPerNzd: fxBaseline.spotInrPerNzd,
        twelveMonthLowInrPerNzd: fxBaseline.twelveMonthLowInrPerNzd,
        twelveMonthHighInrPerNzd: fxBaseline.twelveMonthHighInrPerNzd,
        stressBandPct: fxBaseline.stressBandPct,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "fallback",
        provider: fxBaseline.freeApi.name,
        providerUrl: fxBaseline.freeApi.url,
        asOf: fxBaseline.asOf,
        inrPerNzd: fxBaseline.spotInrPerNzd,
        nzdPerInr: fxBaseline.spotNzdPerInr,
        baseline: {
          spotInrPerNzd: fxBaseline.spotInrPerNzd,
          twelveMonthLowInrPerNzd: fxBaseline.twelveMonthLowInrPerNzd,
          twelveMonthHighInrPerNzd: fxBaseline.twelveMonthHighInrPerNzd,
          stressBandPct: fxBaseline.stressBandPct,
        },
        message:
          error instanceof Error
            ? `Live FX unavailable (${error.message}). Showing the verified baseline rate.`
            : "Live FX unavailable. Showing the verified baseline rate.",
      },
      { status: 200 },
    );
  }
}
