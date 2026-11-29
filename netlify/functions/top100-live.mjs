import { getStore } from "@netlify/blobs";
import basisChart from "../../top100_chart.json" with { type: "json" };
export default async (req) => {
  const store = getStore("room7-top100-store");
  let chart = await store.get("actuele_chart", { type: "json" });
  if (!chart || !Array.isArray(chart) || chart.length === 0) {
    chart = basisChart;
    await store.setJSON("actuele_chart", chart);
  }
  if (req.method === "POST") {
    const body = await req.json().catch(() => ({}));
    const trackId = body.id;
    const track = chart.find((t) => t.id === trackId);
    if (track) {
      track.stemmen = (Number(track.stemmen) || 1) + 1;
      chart.sort((a, b) => (Number(b.stemmen) || 0) - (Number(a.stemmen) || 0));
      await store.setJSON("actuele_chart", chart);
    }
  }
  return new Response(JSON.stringify({ ok: true, updated: new Date().toISOString(), chart }), {
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
  });
};
export const config = { path: "/api/top100" };