// RSS2JSON converts CyberDost I4C's public YouTube Atom feed to JSON.
const FEED_URL = "https://www.youtube.com/feeds/videos.xml?channel_id=UCwNX6q3b_9mtKldvGoZZ7Gw";
const ENDPOINT = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(FEED_URL)}`;

export async function getAlerts(signal) {
  const response = await fetch(ENDPOINT, { signal, headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(response.status === 429 ? "The update service is temporarily rate-limited." : `The update service returned an error (${response.status}).`);
  const data = await response.json();
  if (data.status !== "ok" || !Array.isArray(data.items)) throw new Error("The update service returned an unexpected response.");
  return data.items.filter((item) => {
    try {
      const url = new URL(item.link);
      return url.protocol === "https:" && url.hostname === "www.youtube.com" && (url.pathname === "/watch" || url.pathname.startsWith("/shorts/"));
    } catch { return false; }
  });
}

export function plainText(html = "") {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("script, style").forEach((node) => node.remove());
  return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
}

export function alertDate(value) {
  if (!value) return "Date unavailable";
  const date = new Date(value.includes("T") ? value : `${value.replace(" ", "T")}Z`);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : new Intl.DateTimeFormat("en-IN", { year: "numeric", month: "short", day: "numeric", timeZone: "Asia/Kolkata" }).format(date);
}
