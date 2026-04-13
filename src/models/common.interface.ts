export interface CraftOption {
  label: string;
  value: string;
  icon: React.ComponentType;
}

export interface CraftQuestion {
  question: string;
  options: CraftOption[];
  multiSelect: boolean;
  label?: string;
}

export interface CarftFormData {
  name?: string;
  value?: string | string[];
  label?: string;
  [key: string]: string | string[] | undefined; // Add index signature
}

export interface AmenitiesItem {
  title: string;
  subTitle?: string;
}
