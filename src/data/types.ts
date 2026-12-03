export type InlineSegment =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "link"; label: string; href: string; strong?: boolean };

export interface PersonLink {
  name: string;
  url?: string;
}

export interface MemberGroup {
  title: InlineSegment[];
  statement: InlineSegment[];
  members: PersonLink[];
}

export interface DownloadLink {
  title: string;
  statement: string;
  url: string;
  buttonText: string;
}

export interface Project {
  name: string;
  description: string;
  url: string;
  /** "upstream-first": changes go to another project first. "hosted": lives in the OGC org but came from elsewhere (see `by`). */
  group: "upstream-first" | "hosted";
  /** Where a hosted project comes from, shown as "by …" on its card. */
  by?: string;
}
