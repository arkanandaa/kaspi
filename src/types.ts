export interface Project {
  id?: string;
  title: string;
  description: string;
  imageUrl: string;
  link?: string;
  category: string;
}

export interface Role {
  id?: string;
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface Expertise {
  id?: string;
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
}
