/**
 * Context for comparing Indian imports vs Chinese imports into NZ.
 * Static framing only — tariff lines are broker-grade per SKU elsewhere.
 */

export const nzChinaFtaBackdrop = {
  title: "New Zealand–China FTA baseline",
  bullets: [
    "The NZ–China agreement is in force; Chinese goods can be tariff-free eligible into NZ for many consumer lines.",
    "Do not compete on tariff alone versus China; compete on credible origin, craft, diaspora timing, or regulated categories where India is defensible.",
  ],
  urls: ["https://www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/nz-china-free-trade-agreement/overview"],
} as const;

export const nzIndiaFtaBackdrop = {
  title: "New Zealand–India FTA backdrop",
  bullets: [
    "India’s preferential tariff position into NZ phases in after MFAT confirms entry into force and you meet rules-of-origin.",
    "Even at parity with China on duty, differentiation is rarely automatic — keep proof bundles and compliance paths explicit.",
  ],
  urls: [
    "https://www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-concluded-but-not-in-force/new-zealand-india-free-trade-agreement/key-outcomes",
    "https://www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-concluded-but-not-in-force/new-zealand-india-free-trade-agreement",
  ],
} as const;
