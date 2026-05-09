export interface Project {
  id: string;
  title: string;
  titleAr: string;
  location: string;
  locationAr: string;
  expectedROI: number;
  fundingGoal: number;
  currentFunding: number;
  status: 'open' | 'closed' | 'completed';
  image: string;
  description: string;
  descriptionAr: string;
  developer: string;
  timeline: string;
  murabahaTerm: string;
  riskLevel: 'low' | 'medium' | 'high';
  addedDate?: string;
}

export interface Language {
  code: 'ar' | 'en';
  dir: 'rtl' | 'ltr';
}

export interface BlogPost {
  id: string;
  img: string;
  link: MultilingualContent;
  name: MultilingualContent;
  description: MultilingualContent;
  createdAt: string;
}


export interface BlogPostItem {
  obj: BlogPost;
  file: string;
}

export interface MultilingualContent {
  en: string;
  ar: string;
}