export interface FeaturedQuote {
  text: string;
  author: string;
  source: string;
}

export interface ChapterIllustration {
  filename: string;
  url: string;
  label: string;
  kind: string;
}

export interface ChapterDiagram {
  filename: string;
  url: string;
  label: string;
}

export interface ChapterEntry {
  chapterNumber: number;
  partNumber: number;
  partRoman: string;
  partTitle: string;
  partSlug: string;
  slug: string;
  path: string;
  title: string;
  subtitle: string;
  centralQuestion: string;
  status: string;
  wordCount: number;
  readingTimeMinutes: number;
  totalPackageWords: number;
  capabilityStackLayers: string[];
  flywheelStages: string[];
  outlineTopics: string[];
  keyTakeaways: string[];
  featuredQuote: FeaturedQuote | null;
  tags: string[];
  heroImage: string | null;
  visuals: {
    illustrations: ChapterIllustration[];
    diagrams: ChapterDiagram[];
  };
  files: {
    narrative: string;
    research: string;
    diagrams: string;
    toolkit: string;
  };
}

export interface PartEntry {
  partNumber: number;
  roman: string;
  slug: string;
  title: string;
  tagline: string;
  chapters: ChapterEntry[];
}

export interface FrontMatterDoc {
  slug: string;
  title: string;
  subtitle: string;
  path: string;
  heroImage: string;
  diagramUrl?: string;
  readingTimeMinutes: number;
}

export interface AppendixEntry {
  letter: string;
  slug: string;
  path: string;
  title: string;
  category: string;
  status: string;
  wordCount: number;
  estimatedMinutes: number;
  linkedChapters: number[];
  targetAudiences: string[];
  capabilityStackLayers: string[];
  flywheelStages: string[];
  interactiveToolType: string;
  guideUrl: string;
  diagramUrl: string;
}

export interface SearchRecord {
  id: string;
  type: 'front-matter' | 'chapter' | 'appendix' | 'tool';
  chapterNumber?: number;
  badge: string;
  title: string;
  subtitle: string;
  route: string;
  keywords: string;
}

export interface SiteIndex {
  generatedAt: string;
  book: {
    title: string;
    subtitle: string;
    tagline: string;
    author: string;
    visualSystem: {
      style: string;
      palette: Record<string, string>;
    };
    stats: {
      parts: number;
      chapters: number;
      appendices: number;
      narrativeWords: number;
      packageWords: number;
      appendixWords: number;
      totalWords: number;
    };
  };
  frontMatter: FrontMatterDoc[];
  parts: PartEntry[];
  appendices: AppendixEntry[];
  searchIndex: SearchRecord[];
}

export interface ReaderPreferences {
  fontSize: 'sm' | 'md' | 'lg';
  fontFamily: 'serif' | 'sans';
  audienceLens: 'all' | 'student' | 'seeker' | 'professional' | 'leader';
}
