import { createProgressStore, missionCompleted, selectAccuracy } from "./progressStore";
beforeEach(() => localStorage.clear());
test("records each mission once and calculates accuracy", () => {
  const store = createProgressStore("test");
  store.dispatch(missionCompleted({ id:"one", title:"One", correct:1, total:1 }));
  store.dispatch(missionCompleted({ id:"one", title:"One", correct:0, total:1 }));
  expect(store.getState().missions.completed).toEqual(["one"]);
  expect(selectAccuracy(store.getState())).toBe(100);
});
test("handles malformed saved progress", () => {
  localStorage.setItem("broken", "not json");
  expect(createProgressStore("broken").getState().missions.completed).toEqual([]);
});
