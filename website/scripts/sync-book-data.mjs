import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const WEBSITE_ROOT = path.resolve(__dirname, '..');
const BOOK_ROOT = path.resolve(WEBSITE_ROOT, '..');
const PUBLIC_DIR = path.join(WEBSITE_ROOT, 'public');
const CONTENT_LINK_DIR = path.join(PUBLIC_DIR, 'book-content');
const DATA_DIR = path.join(PUBLIC_DIR, 'data');

fs.mkdirSync(CONTENT_LINK_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

const manifestPath = path.join(BOOK_ROOT, 'book-manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

// Symlink top-level book directories into public/book-content for zero-duplication serving
const dirsToLink = [
  '00-front-matter',
  'appendices',
  ...manifest.parts.map((p) => p.slug),
];

// Copy book directories cleanly on Vercel/CI; symlink locally for zero-duplication dev
const useRealCopy = Boolean(process.env.VERCEL || process.env.CI);
for (const dirName of dirsToLink) {
  const target = path.join(BOOK_ROOT, dirName);
  const linkPath = path.join(CONTENT_LINK_DIR, dirName);
  if (fs.existsSync(linkPath) || fs.lstatSync(linkPath, { throwIfNoEntry: false })) {
    fs.rmSync(linkPath, { recursive: true, force: true });
  }
  if (useRealCopy) {
    fs.cpSync(target, linkPath, { recursive: true });
  } else {
    fs.symlinkSync(target, linkPath, 'dir');
  }
}

// Helper to pick best hero image for a chapter (prefer raster .png/.jpg over .svg)
function pickHeroImage(chapterDirRel, assetsImages = []) {
  const raster = assetsImages.find(
    (img) => (img.endsWith('.png') || img.endsWith('.jpg') || img.endsWith('.jpeg')) && img.includes('hero')
  ) || assetsImages.find((img) => img.endsWith('.png') || img.endsWith('.jpg') || img.endsWith('.jpeg'));
  if (raster) return `/book-content/${chapterDirRel}/${raster}`;
  // Fallback scan images/ dir
  const imgDir = path.join(BOOK_ROOT, chapterDirRel, 'images');
  if (fs.existsSync(imgDir)) {
    const files = fs.readdirSync(imgDir).filter((f) => /\.(png|jpe?g)$/i.test(f));
    const preferred = files.find((f) => f.includes('hero')) || files[0];
    if (preferred) return `/book-content/${chapterDirRel}/images/${preferred}`;
  }
  return null;
}

function getAllChapterVisuals(chapterDirRel, assets = {}) {
  const imgDir = path.join(BOOK_ROOT, chapterDirRel, 'images');
  const diagDir = path.join(BOOK_ROOT, chapterDirRel, 'diagrams');
  const illustrations = [];
  const diagrams = [];

  if (fs.existsSync(imgDir)) {
    const files = fs.readdirSync(imgDir).sort();
    for (const f of files) {
      if (/\.(png|jpe?g)$/i.test(f)) {
        illustrations.push({
          filename: f,
          url: `/book-content/${chapterDirRel}/images/${f}`,
          label: f
            .replace(/\.(png|jpe?g)$/i, '')
            .replace(/^ch\d+-(hero-|concept-)?/i, '')
            .replace(/-/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase()),
          kind: f.includes('hero') ? 'Hero Illustration' : 'Concept Illustration',
        });
      }
    }
  }

  if (fs.existsSync(diagDir)) {
    const files = fs.readdirSync(diagDir).sort();
    for (const f of files) {
      if (/\.svg$/i.test(f)) {
        diagrams.push({
          filename: f,
          url: `/book-content/${chapterDirRel}/diagrams/${f}`,
          label: f
            .replace(/\.svg$/i, '')
            .replace(/^ch\d+-/i, '')
            .replace(/-/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase()),
        });
      }
    }
  }

  return { illustrations, diagrams };
}

// Front matter metadata
const frontMatterDocs = [
  {
    slug: 'author-note',
    title: "Author's Note",
    subtitle: 'From the quiet public libraries of Kurnool to the age of AI — why Satya Gunampalli wrote this book',
    path: '00-front-matter/author-note.md',
    heroImage: '/book-content/00-front-matter/images/fw01-human-ai-capability-stack.jpg',
    readingTimeMinutes: 3,
  },
  {
    slug: 'central-thesis',
    title: 'Central Thesis & Book Architecture',
    subtitle: 'Why as intelligence becomes abundant, human judgment, agency, creativity, and purpose become priceless',
    path: '00-front-matter/central-thesis.md',
    heroImage: '/book-content/00-front-matter/images/fw02-capability-opportunity-flywheel.jpg',
    readingTimeMinutes: 4,
  },
  {
    slug: 'framework-1-capability-stack',
    title: 'Signature Framework 1: The Human + AI Capability Stack',
    subtitle: 'Five ascending layers from AI Literacy and Orchestration up to Cognitive Depth, Human Judgment, and Vision & Purpose',
    path: '00-front-matter/framework-1-capability-stack.md',
    heroImage: '/book-content/00-front-matter/images/fw01-human-ai-capability-stack.jpg',
    diagramUrl: '/book-content/00-front-matter/diagrams/fw01-capability-stack.svg',
    readingTimeMinutes: 4,
  },
  {
    slug: 'framework-2-opportunity-flywheel',
    title: 'Signature Framework 2: The Opportunity Flywheel',
    subtitle: 'Six compounding stages that turn deep learning and critical thinking into shipped proof, relationships, and created opportunities',
    path: '00-front-matter/framework-2-opportunity-flywheel.md',
    heroImage: '/book-content/00-front-matter/images/fw02-capability-opportunity-flywheel.jpg',
    diagramUrl: '/book-content/00-front-matter/diagrams/fw02-opportunity-flywheel.svg',
    readingTimeMinutes: 4,
  },
];

// Enrich parts and chapters from every chapter's metadata.json
const enrichedParts = [];
const allChaptersFlat = [];
let totalNarrativeWords = 0;
let totalPackageWords = 0;

for (const part of manifest.parts) {
  const enrichedChapters = [];
  for (const ch of part.chapters) {
    const chMetaPath = path.join(BOOK_ROOT, ch.path, 'metadata.json');
    const chMeta = fs.existsSync(chMetaPath)
      ? JSON.parse(fs.readFileSync(chMetaPath, 'utf8'))
      : {};

    const visuals = getAllChapterVisuals(ch.path, chMeta.assets);
    const heroImage = pickHeroImage(ch.path, chMeta.assets?.images || []);
    const enriched = {
      chapterNumber: ch.chapterNumber,
      partNumber: part.partNumber,
      partRoman: part.roman,
      partTitle: part.title,
      partSlug: part.slug,
      slug: ch.slug,
      path: ch.path,
      title: chMeta.title || ch.title,
      subtitle: chMeta.subtitle || '',
      centralQuestion: chMeta.centralQuestion || '',
      status: chMeta.status || ch.status || 'complete',
      wordCount: chMeta.wordCount || ch.wordCount || 0,
      readingTimeMinutes: chMeta.readingTimeMinutes || ch.readingTimeMinutes || 11,
      totalPackageWords: ch.totalPackageWords || 0,
      capabilityStackLayers: chMeta.capabilityStackLayers || [],
      flywheelStages: chMeta.flywheelStages || [],
      outlineTopics: chMeta.outlineTopics || [],
      keyTakeaways: chMeta.keyTakeaways || [],
      featuredQuote: chMeta.featuredQuote || null,
      tags: chMeta.tags || [],
      heroImage,
      visuals,
      files: {
        narrative: `/book-content/${ch.path}/chapter.md`,
        research: `/book-content/${ch.path}/research-and-evidence.md`,
        diagrams: `/book-content/${ch.path}/diagrams.md`,
        toolkit: `/book-content/${ch.path}/career-and-student-toolkit.md`,
      },
    };
    totalNarrativeWords += enriched.wordCount;
    totalPackageWords += enriched.totalPackageWords;
    enrichedChapters.push(enriched);
    allChaptersFlat.push(enriched);
  }
  enrichedParts.push({
    partNumber: part.partNumber,
    roman: part.roman,
    slug: part.slug,
    title: part.title,
    tagline: part.tagline,
    chapters: enrichedChapters,
  });
}

// Enrich all 20 appendices
const appendixCategories = {
  A: 'Assess & Think',
  B: 'Assess & Think',
  C: 'Assess & Think',
  D: 'Assess & Think',
  E: 'Assess & Think',
  F: 'AI Workflows & Sprint',
  G: 'AI Workflows & Sprint',
  H: 'AI Workflows & Sprint',
  I: 'Brand & Portfolio',
  J: 'Brand & Portfolio',
  K: 'Brand & Portfolio',
  L: 'Brand & Portfolio',
  M: 'Brand & Portfolio',
  N: 'Brand & Portfolio',
  O: 'Brand & Portfolio',
  P: 'Network, Hire & Sustain',
  Q: 'Network, Hire & Sustain',
  R: 'Network, Hire & Sustain',
  S: 'Network, Hire & Sustain',
  T: 'Network, Hire & Sustain',
};

const enrichedAppendices = [];
let totalAppendixWords = 0;

for (const app of manifest.appendices) {
  const appMetaPath = path.join(BOOK_ROOT, app.path, 'metadata.json');
  const appMeta = fs.existsSync(appMetaPath)
    ? JSON.parse(fs.readFileSync(appMetaPath, 'utf8'))
    : {};
  const wc = appMeta.wordCount || app.wordCount || 0;
  totalAppendixWords += wc;
  enrichedAppendices.push({
    letter: app.letter,
    slug: app.slug,
    path: app.path,
    title: appMeta.title || app.title,
    category: appendixCategories[app.letter] || 'Toolkit',
    status: appMeta.status || app.status || 'complete',
    wordCount: wc,
    estimatedMinutes: appMeta.estimatedMinutes || 25,
    linkedChapters: appMeta.linkedChapters || app.linkedChapters || [],
    targetAudiences: appMeta.targetAudiences || ['College Students', 'Job Seekers', 'Professionals'],
    capabilityStackLayers: appMeta.capabilityStackLayers || [],
    flywheelStages: appMeta.flywheelStages || [],
    interactiveToolType: appMeta.interactiveToolType || app.interactiveToolType || '',
    guideUrl: `/book-content/${app.path}/appendix.md`,
    diagramUrl: `/book-content/${app.path}/diagram.svg`,
  });
}

// Build lightweight instant search index
const searchIndex = [
  ...frontMatterDocs.map((doc) => ({
    id: `fm-${doc.slug}`,
    type: 'front-matter',
    badge: 'Front Matter',
    title: doc.title,
    subtitle: doc.subtitle,
    route: `/front-matter/${doc.slug}`,
    keywords: `${doc.title} ${doc.subtitle} satya gunampalli kurnool framework capability stack flywheel`.toLowerCase(),
  })),
  ...allChaptersFlat.map((ch) => ({
    id: `ch-${ch.chapterNumber}`,
    type: 'chapter',
    chapterNumber: ch.chapterNumber,
    badge: `Ch. ${ch.chapterNumber} · Part ${ch.partRoman}`,
    title: ch.title,
    subtitle: ch.subtitle || ch.centralQuestion,
    route: `/chapter/${ch.slug}`,
    keywords: [
      `chapter ${ch.chapterNumber}`,
      ch.title,
      ch.subtitle,
      ch.centralQuestion,
      ch.partTitle,
      ...(ch.outlineTopics || []),
      ...(ch.keyTakeaways || []),
      ...(ch.tags || []),
      ch.featuredQuote?.author || '',
      ch.featuredQuote?.text || '',
    ]
      .join(' ')
      .toLowerCase(),
  })),
  ...enrichedAppendices.map((app) => ({
    id: `app-${app.letter}`,
    type: 'appendix',
    badge: `Appendix ${app.letter}`,
    title: app.title,
    subtitle: `${app.category} · Linked to Ch. ${app.linkedChapters.join(', ')}`,
    route: `/appendix/${app.slug}`,
    keywords: [
      `appendix ${app.letter}`,
      app.title,
      app.category,
      app.interactiveToolType,
      ...(app.capabilityStackLayers || []),
      ...(app.flywheelStages || []),
    ]
      .join(' ')
      .toLowerCase(),
  })),
  {
    id: 'studio-assessment',
    type: 'tool',
    badge: 'Interactive Tool',
    title: '6-Axis Personal Capability Assessment & Live Radar',
    subtitle: 'Score your 6 domains (1–5), inspect your baseline radar chart, and uncover your Top 2 leverage gaps',
    route: '/studio?tool=assessment',
    keywords: 'capability assessment radar chart scorecard self audit top 2 leverage gaps chapter 36 appendix a',
  },
  {
    id: 'studio-sprint',
    type: 'tool',
    badge: 'Interactive Tool',
    title: '90-Day Human + AI Transformation Sprint Planner',
    subtitle: 'Track Weeks 1–12 across Learn, Build, and Publish with Gollwitzer If-Then plans and Day 66 habit milestone',
    route: '/studio?tool=sprint',
    keywords: '90 day challenge sprint planner habits lally 66 days gollwitzer if then chapter 37 appendix h',
  },
  {
    id: 'studio-positioning',
    type: 'tool',
    badge: 'Interactive Tool',
    title: 'Outcomes-First Positioning & Problem Brief Builder',
    subtitle: 'Craft a sharp LinkedIn headline, 60-word narrative bio, and 1-page Company Problem Brief',
    route: '/studio?tool=positioning',
    keywords: 'positioning statement linkedin headline personal brand problem brief job search chapter 23 25 27 appendix i',
  },
  {
    id: 'studio-scorecard',
    type: 'tool',
    badge: 'Interactive Tool',
    title: '100-Point Personal Development & Next 1,000 Days Scorecard',
    subtitle: 'Measure Capability Stack, Opportunity Flywheel, and Lives Touched across Day 1 to Day 1,000',
    route: '/studio?tool=scorecard',
    keywords: 'scorecard 100 points 1000 days manifesto purpose lives touched chapter 35 38 39 appendix t',
  },
];

const siteIndex = {
  generatedAt: new Date().toISOString(),
  book: {
    title: manifest.bookTitle,
    subtitle: manifest.subtitle,
    tagline: manifest.tagline,
    author: manifest.author,
    visualSystem: manifest.visualSystem,
    stats: {
      parts: enrichedParts.length,
      chapters: allChaptersFlat.length,
      appendices: enrichedAppendices.length,
      narrativeWords: totalNarrativeWords,
      packageWords: totalPackageWords,
      appendixWords: totalAppendixWords,
      totalWords: totalPackageWords + totalAppendixWords + 2361,
    },
  },
  frontMatter: frontMatterDocs,
  parts: enrichedParts,
  appendices: enrichedAppendices,
  searchIndex,
};

fs.writeFileSync(
  path.join(DATA_DIR, 'site-index.json'),
  JSON.stringify(siteIndex, null, 2),
  'utf8'
);

console.log(
  `Synced book-manifest.json -> public/data/site-index.json: ${enrichedParts.length} parts, ${allChaptersFlat.length} chapters (${totalNarrativeWords.toLocaleString()} narrative words), ${enrichedAppendices.length} appendices (${totalAppendixWords.toLocaleString()} words), ${searchIndex.length} search records.`
);
