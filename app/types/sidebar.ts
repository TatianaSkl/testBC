export type SidebarProps = {
  grouped: Record<string, number>;
  selected: string[];
  toggleType: (title: string) => void;
  resetTypes: () => void;
  total: number;
};
