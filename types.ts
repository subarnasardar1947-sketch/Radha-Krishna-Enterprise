
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image?: string;
}

export interface Project {
  id: string;
  category: string;
  title: string;
  imageUrl: string;
}

export interface ClientRecord {
  name: string;
  value: string;
}

export interface ToolItem {
  name: string;
  icon: string;
}

export interface InfrastructureCategory {
  title: string;
  items: ToolItem[];
}
