export const APP_TITLE = "Todo app";

export function formatPageTitle(openCount: number): string {
  return openCount > 0 ? `${APP_TITLE} (${openCount})` : APP_TITLE;
}
