import { dashboardOverviewMock } from "../mock/dashboard";

export async function getDashboardOverview() {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return dashboardOverviewMock;
}
