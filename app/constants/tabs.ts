export const tabs = [
  {
    id: "history",
    label: "History",
  },
  {
    id: "compare",
    label: "Compare",
  },
  {
    id: "favorites",
    label: "Favorites",
  },
  {
    id: "logs",
    label: "Logs",
  },
] as const;

export type TabType = (typeof tabs)[number]["id"];
