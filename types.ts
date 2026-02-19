export enum SlideLayout {
  TITLE = 'TITLE',
  SPLIT_IMAGE_LEFT = 'SPLIT_IMAGE_LEFT',
  SPLIT_TEXT_LEFT = 'SPLIT_TEXT_LEFT',
  GRID = 'GRID',
  MINIMAL_CENTER = 'MINIMAL_CENTER',
  LIST = 'LIST'
}

export interface SlideContent {
  id: number;
  layout: SlideLayout;
  title: string;
  subtitle?: string;
  number?: string;
  content?: {
    heading?: string;
    body: string | string[];
    subPoints?: { title: string; desc: string }[];
  };
  imagePlaceholder?: string; // URL for picsum
  theme: 'light' | 'dark';
}