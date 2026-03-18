export interface Program {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'coming-soon';
  image: string;
  accentColor?: string;
}

export type Screen = 'catalog' | 'program-module' | 'materials' | 'about';
export type ModuleSection = 'capa' | 'overview' | 'semanas' | 'biblioteca' | 'materiais' | 'sobre';
export type ModuleScreen = {
  section: ModuleSection;
  weekIndex?: number; // 0 to 3 for weeks 1 to 4
};
