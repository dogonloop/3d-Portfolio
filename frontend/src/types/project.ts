export interface ProjectTag {
  id: number;
  name: string;
  path: string;
}

export interface ProjectShot {
  width: number;
  height: number;
  src: string;
  caption?: string;
}

export interface ProjectVideo {
  src: string;
  poster?: string;
}

export interface Project {
  slug: string;
  title: string;
  desc: string;
  summary: string;
  href: string;
  repository?: string;
  logo: string;
  cover: string;
  /** Lighter 1200x630 card for link previews, when the cover is too heavy for WhatsApp. */
  shareImage?: string;
  tags: ProjectTag[];
  video?: ProjectVideo;
  shots: ProjectShot[];
}
