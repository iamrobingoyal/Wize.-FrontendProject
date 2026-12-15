import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { AuthProvider } from "../context/AuthContext";
import { createProgressStore } from "../state/progressStore";
import Shield from "./Shield";
test("validates input, explains signals, and clears a stale result after editing", async () => {
  const user = userEvent.setup();
  render(<MemoryRouter><AuthProvider><Provider store={createProgressStore("shield-test")}><Shield /></Provider></AuthProvider></MemoryRouter>);
  await user.click(screen.getByRole("button", { name:"Check message" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Paste a message");
  await user.click(screen.getByRole("button", { name:"Suspicious refund" }));
  await user.click(screen.getByRole("button", { name:"Check message" }));
  expect(screen.getByText("High signals")).toBeInTheDocument();
  await user.type(screen.getByLabelText("Message or payment instruction"), " extra");
  expect(screen.getByRole("heading", { name:"Your result appears here" })).toBeInTheDocument();
});
