export type User = {
  id: string;
  name: string;
  email: string;
};

export type Category = {
  id: string;
  name: string;
  itemsLeft: number | 'All items collected';
  icon: string;
  colorClass: string;
  items?: Item[];
};

export type Item = {
  id: string;
  name: string;
  icon: string;
  checked: boolean;
};
