export type MagazineCategory =
  | "Locomotion & Hardware"
  | "Dexterous Manipulation"
  | "Foundation Models & RL"
  | "Safety & Systems";

export type DiagramId =
  | "capture-point-lipm"
  | "actuator-reflected-inertia"
  | "sim2real-loop"
  | "tendon-capstan-routing"
  | "tactile-slip-reflex"
  | "friction-cone-egg"
  | "vla-vs-modular"
  | "dual-system-timing"
  | "action-chunk-flow"
  | "data-pyramid"
  | "teacher-student-rl"
  | "motion-retargeting-pipeline"
  | "safety-defense-stack";

export interface ComicPanelRef {
  issue: 1 | 2 | 3;
  panel: number;
  panelSlug: string;
  label: string;
}

export interface ArticleReference {
  id: string;
  authors: string;
  year: number;
  title: string;
  venue: string;
  url: string;
  note?: string;
}

export type ArticleBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "bullets";
      items: { lead: string; text: string }[];
    }
  | {
      type: "equation";
      number: string;
      title: string;
      mathml: string;
      ariaLabel: string;
      variables: string;
    }
  | {
      type: "table";
      caption: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: "worked-example";
      title: string;
      setup: string;
      steps: string[];
      result: string;
    }
  | {
      type: "figure";
      image: string;
      alt: string;
      caption: string;
      panelRef: ComicPanelRef;
      aspect?: "portrait" | "landscape";
    }
  | {
      type: "diagram";
      diagramId: DiagramId;
      caption: string;
    }
  | {
      type: "callout";
      tone: "failure" | "guidance" | "insight";
      title: string;
      body: string;
      points?: string[];
    };

export interface ArticleSection {
  id: string;
  heading: string;
  blocks: ArticleBlock[];
}

export interface MagazineArticle {
  number: string; // "01" .. "13"
  slug: string;
  title: string;
  shortTitle: string;
  deck: string;
  seoTitle: string;
  seoDescription: string;
  category: MagazineCategory;
  tags: string[];
  publishedAt: string;
  readingTimeMin: number;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  heroPanelRef: ComicPanelRef;
  ogImage: string;
  ogAlt: string;
  comicRefs: ComicPanelRef[];
  learnHubSlug?: string;
  learnHubTitle?: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  openProblems: string[];
  whatToBuildNext: string[];
  references: ArticleReference[];
  relatedSlugs: string[];
}
