import { getStore } from "@netlify/blobs";
export default async () => {
  const store = getStore("room7-top100-store");
  const chart = await store.get("actuele_chart", { type: "json" });
  if (chart && Array.isArray(chart)) {
    chart.sort((a, b) => (Number(b.stemmen) || 0) - (Number(a.stemmen) || 0));
    chart.forEach((item, idx) => { item.positie = idx + 1; item.top10 = idx < 10; });
    await store.setJSON("actuele_chart", chart);
    await store.setJSON("laatste_nacht_run", { datum: new Date().toISOString(), aantal: chart.length });
  }
};
export const config = { schedule: "@daily" };