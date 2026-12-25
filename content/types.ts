export interface ResearchInsight {
  observation: string;
  decision: string;
}
export interface Interview {
  title: string;
  notes: string;
}
export interface Testimonial {
  attribution: string;
  quote: string;
}
export interface ProductDecision {
  title: string;
  reasoning: string;
}
export interface FeaturePriority {
  feature: string;
  priority: string;
  rationale: string;
}
export interface ProductMetric {
  value: string;
  label: string;
  source: string;
}
export interface Iteration {
  before: string;
  after: string;
  caption: string;
}
export interface RoadmapItem {
  stage: "Now" | "Next" | "Later";
  description: string;
}
export interface ProductArtifact {
  title: string;
  status: "published" | "draft";
  kind: "text" | "pdf" | "link";
  body?: string;
  url?: string;
}
export interface Chapter {
  id: string;
  title: string;
  intro?: string;
  decisions?: ProductDecision[];
  artifacts?: ProductArtifact[];
  metrics?: ProductMetric[];
  gallery?: { src: string; caption: string; width: number; height: number }[];
  demo?: string;
  localVideo?: string;
  flow?: string[];
  interviews?: Interview[];
  feedback?: Testimonial[];
  iteration?: Iteration;
  priorities?: FeaturePriority[];
  roadmap?: RoadmapItem[];
  insights?: ResearchInsight[];
}
export interface Product {
  slug: string;
  name: string;
  category: string;
  headline: string;
  summary: string;
  live: string;
  repo?: string;
  tags: string[];
  skills?: string[];
  chapters: Chapter[];
}
