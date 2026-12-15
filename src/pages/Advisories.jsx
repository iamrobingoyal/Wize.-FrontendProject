import { useCallback, useEffect, useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import { alertDate, plainText, getAlerts } from "../services/advisories";

export default function Advisories() {
  const [state, setState] = useState({ status: "loading", data: [], error: "" });
  const [query, setQuery] = useState("");
  const suggestions = ["UPI", "fraud", "job", "phishing"];
  const [version, setVersion] = useState(0);
  const refresh = useCallback(() => { setState({ status: "loading", data: [], error: "" }); setVersion((n) => n + 1); }, []);
  useEffect(() => {
    const controller = new AbortController();
    getAlerts(controller.signal).then((data) => setState({ status: "success", data, error: "" })).catch((error) => {
      if (error.name !== "AbortError") setState({ status: "error", data: [], error: error.message || "Unable to reach the service." });
    });
    return () => controller.abort();
  }, [version]);
  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return state.data.filter((item) => `${plainText(item.title)} ${plainText(item.description)}`.toLowerCase().includes(search));
  }, [state.data, query]);
  return <main className="container page updates-page">
    <PageHeader title="CyberDost updates" lede="Explore recent cyber safety videos and scam-awareness updates from India's CyberDost I4C." />
    <div className="updates-note"><strong>From India's cybercrime coordination centre</strong><p>CyberDost is an awareness initiative of the Indian Cyber Crime Coordination Centre (I4C), Ministry of Home Affairs. These are its recent YouTube videos; some cover general cyber safety or events. This feed does not include every official scam alert and may be delayed or unavailable. It is delivered through YouTube and RSS2JSON.</p><a href="https://www.youtube.com/channel/UCwNX6q3b_9mtKldvGoZZ7Gw" target="_blank" rel="noreferrer">Visit CyberDost on YouTube</a> · <a href="https://cybercrime.gov.in/Webform/Advisory.aspx" target="_blank" rel="noreferrer">View national cybercrime advisories</a></div>
    <section aria-labelledby="recent-title"><div className="updates-heading"><div><span className="section-eyebrow">INDIA · I4C CYBERDOST</span><h2 id="recent-title">Recent videos and updates</h2><p>Search the recent videos available in this feed.</p></div><button className="btn btn-secondary" type="button" onClick={refresh} disabled={state.status === "loading"}>Refresh</button></div>
      <div className="alerts-controls"><label>Search updates<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try UPI, fraud or phishing" /></label><div className="alerts-suggestions" role="group" aria-label="Suggested searches"><span>Explore topics:</span>{suggestions.map((term) => <button type="button" className="chip" key={term} aria-pressed={query === term} onClick={() => setQuery(query === term ? "" : term)}>{term}</button>)}{query && <button type="button" className="chip" onClick={() => setQuery("")}>Clear search</button>}</div><p className="muted">These searches look for words in the current feed; they do not classify every video.</p></div>
      {state.status === "loading" && <p className="updates-status" role="status">Loading CyberDost updates…</p>}
      {state.status === "error" && <div className="updates-status" role="alert"><strong>Updates are unavailable right now.</strong><p>{state.error} Check your connection and try again, or visit CyberDost directly.</p><p><a href="https://www.youtube.com/channel/UCwNX6q3b_9mtKldvGoZZ7Gw" target="_blank" rel="noreferrer">Open the CyberDost channel</a></p><button className="btn btn-secondary btn-sm" onClick={refresh}>Try again</button></div>}
      {state.status === "success" && (filtered.length ? <><p role="status" className="muted">Showing {filtered.length} of {state.data.length} available updates</p><div className="updates-grid">{filtered.map((item) => <article className="updates-card" key={item.guid || item.link}><span className="updates-tag">CyberDost video</span><h3>{plainText(item.title) || "CyberDost update"}</h3><p>Published {alertDate(item.pubDate)}</p><a href={item.link} target="_blank" rel="noreferrer">Watch on YouTube</a></article>)}</div></> : <p className="updates-status" role="status">{state.data.length ? "No updates match your search. Try another term." : "No CyberDost updates are available in the feed right now."}</p>)}
    </section>
  </main>;
}
