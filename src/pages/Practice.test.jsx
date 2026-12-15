import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { AuthProvider } from "../context/AuthContext";
import { createProgressStore } from "../state/progressStore";
import Practice from "./Practice";
test("next mission starts unanswered and tracks completed first mission", async () => {
  const user = userEvent.setup();
  const store = createProgressStore("mission-test");
  render(<MemoryRouter initialEntries={["/practice/refund-qr"]}><AuthProvider><Provider store={store}><Routes><Route path="/practice/:scenarioId" element={<Practice />} /></Routes></Provider></AuthProvider></MemoryRouter>);
  await user.click(screen.getByRole("button", { name:/Decline, then verify/ }));
  await user.click(screen.getByRole("button", { name:"Finish mission" }));
  await user.click(screen.getByRole("link", { name:"Next mission" }));
  expect(screen.getByRole("heading", { name:"An unexpected collect request" })).toBeInTheDocument();
  expect(screen.queryByText("Good call.")).not.toBeInTheDocument();
  expect(store.getState().missions.completed).toEqual(["refund-qr"]);
});
