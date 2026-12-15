import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Advisories from "./Advisories";
const data = { status: "ok", items: [
  { guid:"one", title:"Avoid job scams", link:"https://www.youtube.com/watch?v=one", pubDate:"2026-12-10 15:20:04", description:"<p>Check unexpected job offers.</p>" },
  { guid:"two", title:"Avoid refund fraud", link:"https://www.youtube.com/shorts/two", description:"<p>Beware fake refunds.</p>" },
  { guid:"bad", title:"Untrusted link", link:"https://example.com/watch?v=bad" },
] };
afterEach(() => { delete global.fetch; });
test("loads CyberDost videos, filters the feed and shows an empty search state", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok:true, json:async () => data });
  const user = userEvent.setup(); render(<Advisories />);
  expect(screen.getByRole("status")).toHaveTextContent("Loading");
  expect(await screen.findByText("Avoid job scams")).toBeInTheDocument();
  expect(screen.queryByText("Untrusted link")).not.toBeInTheDocument();
  expect(screen.getByText("Published 10 Dec 2026")).toBeInTheDocument();
  await user.type(screen.getByLabelText("Search updates"), "refund");
  expect(screen.queryByText("Avoid job scams")).not.toBeInTheDocument();
  expect(screen.getByText("Avoid refund fraud")).toBeInTheDocument();
  await user.clear(screen.getByLabelText("Search updates"));
  await user.type(screen.getByLabelText("Search updates"), "does-not-exist");
  expect(screen.getByText(/No updates match/)).toBeInTheDocument();
});
test("shows an error and recovers on retry", async () => {
  global.fetch = jest.fn().mockRejectedValueOnce(new Error("Offline")).mockResolvedValueOnce({ ok:true, json:async () => data });
  const user = userEvent.setup(); render(<Advisories />);
  expect(await screen.findByRole("alert")).toHaveTextContent("Offline");
  await user.click(screen.getByRole("button", { name:"Try again" }));
  expect(await screen.findByText("Avoid job scams")).toBeInTheDocument();
});
test("reports an empty feed without claiming a successful match", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok:true, json:async () => ({ status:"ok", items:[] }) });
  render(<Advisories />);
  expect(await screen.findByText(/No CyberDost updates are available/)).toBeInTheDocument();
});
test("suggested topics apply and clear a search", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok:true, json:async () => data });
  const user = userEvent.setup(); render(<Advisories />);
  await screen.findByText("Avoid job scams");
  await user.click(screen.getByRole("button", { name:"job" }));
  expect(screen.getByLabelText("Search updates")).toHaveValue("job");
  expect(screen.queryByText("Avoid refund fraud")).not.toBeInTheDocument();
  await user.click(screen.getByRole("button", { name:"Clear search" }));
  expect(screen.getByText("Avoid refund fraud")).toBeInTheDocument();
});
