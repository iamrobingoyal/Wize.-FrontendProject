import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { createProgressStore, recoveryCheckToggled } from "../state/progressStore";
import Recovery from "./Recovery";

test("a previously saved recovery step can be unchecked and checked again", async () => {
  const store = createProgressStore("recovery-test");
  store.dispatch(recoveryCheckToggled("recovery-suspected-fraud-0"));
  const user = userEvent.setup();
  render(<MemoryRouter><Provider store={store}><Recovery /></Provider></MemoryRouter>);
  await user.selectOptions(screen.getByLabelText("What best describes the issue?"), "Suspected fraud");
  await user.click(screen.getByRole("button", { name:"Show guidance" }));
  const box = screen.getByRole("checkbox", { name:"Stop further payments and do not share secrets" });
  expect(box).toBeChecked();
  await user.click(box); expect(box).not.toBeChecked();
  await user.click(box); expect(box).toBeChecked();
});
