
export interface User {
  id: string;
  email: string;
}

export interface LessonPage {
  pageNumber: number;
  content: string; // Placeholder para o conteúdo da página do PDF
}

export interface Module {
  id: string;
  title: string;
  pages: LessonPage[];
}

export interface Course {
  id: string;
  title: string;
  slogan: string;
  description: string;
  benefits: string[];
  modules: Module[];
}
