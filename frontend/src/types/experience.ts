/**
 * Text fields support `**emphasis**`: wrapped spans render as metrics
 * (mono, tabular figures) so numbers line up and stand out.
 */
export interface ExperienceGroup {
  label?: string;
  href?: string;
  description?: string;
  points: string[];
}

export interface ExperienceRole {
  title: string;
  duration?: string;
  summary?: string;
  groups: ExperienceGroup[];
  /** Render collapsed behind a disclosure (for older roles). */
  collapsed?: boolean;
}

export interface Experience {
  id: number;
  company: string;
  /** Headline numbers for the magazine: value, then what it means. */
  figures?: [string, string][];
  logo: string;
  href?: string;
  /** One line on what the company does. */
  blurb?: string;
  location: string;
  duration: string;
  current?: boolean;
  stack?: string[];
  roles: ExperienceRole[];
}
