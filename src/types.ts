export interface Trend {
  id: string;
  genre: string;
  description: string;
  growth: string;
  share: number;
  imageUrl: string;
  link?: string;
}

export interface Playlist {
  id: string;
  title: string;
  slug: string;
  imageUrl: string;
  link?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  link?: string;
}

export interface ArtistFashion {
  id: string;
  name: string;
  concept: string;
  description: string;
  analysisNote: string;
  imageUrl: string;
  musicStyle: string;
  themeColor: string;
  accentColor: string;
  keywords: string[];
}
