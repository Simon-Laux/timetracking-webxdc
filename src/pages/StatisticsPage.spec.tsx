import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { StatisticsPage } from "./StatisticsPage";

vi.mock("react-router-dom", () => ({ useNavigate: () => vi.fn() }));
vi.mock("../store", () => {
  const useStore = () => [];
  useStore.getState = () => ({ getTimeSpendByLabel: () => [] });
  return { useStore };
});

afterEach(() => {
  vi.useRealTimers();
});

test.each([
  ["2025-12-31", "2026 Week 1", "2025 Week 52"],
  ["2021-01-01", "2020 Week 53", "2020 Week 52"],
  ["2021-01-05", "2021 Week 1", "2020 Week 53"],
])("weekly statistics on %s use ISO week years", (date, current, previous) => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(date + "T12:00:00"));

  const html = renderToStaticMarkup(<StatisticsPage />).replace(/\s+/g, " ");

  expect(html).toContain(current + " (This Week)");
  expect(html).toContain(previous);
});
