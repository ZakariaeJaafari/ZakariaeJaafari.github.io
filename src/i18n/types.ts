import type { SkillGroup } from "../data/skills";

export interface RoleCopy {
  id: string;
  title: string;
  company: string;
  /** Short name used where skills point back to a job. */
  short: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
}

/** Long case-study copy. Homepage copy and figures live in work.ts. */
export interface ProjectCopy {
  oneLiner: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  decisions?: { title: string; body: string }[];
  /** What is unfinished, stated plainly. */
  status?: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    projects: string;
    experience: string;
    skills: string;
    education: string;
    contact: string;
    cv: string;
    menu: string;
    skip: string;
    primary: string;
    mobile: string;
    languages: string;
    theme: string;
  };
  hero: {
    role: string;
    summary: string;
    contact: string;
    photoAlt: string;
    facts: { label: string; value: string }[];
  };
  map: { heading: string; caption: string; label: string };
  experience: { heading: string; environment: string; roles: RoleCopy[] };
  projects: {
    heading: string;
    intro: string;
    more: string;
    details: string;
    source: string;
    overview: string;
    problem: string;
    solution: string;
    flow: string;
    inRepo: string;
    screenshots: string;
    decisions: string;
    status: string;
    technologies: string;
    crumb: string;
    next: string;
    business: string;
  };
  projectPages: Record<string, ProjectCopy>;
  skills: {
    heading: string;
    intro: string;
    usedIn: string;
    ragNote: string;
    names: Record<SkillGroup["id"], string>;
  };
  education: {
    heading: string;
    certsHeading: string;
    verify: string;
    items: {
      title: string;
      school: string;
      location: string;
      start: string;
      end: string;
    }[];
    certs: {
      title: string;
      issuer: string;
      date: string;
      credential?: string;
      url?: string;
    }[];
  };
  recommendation: {
    heading: string;
    quote: string;
    attribution: string;
    context: string;
  };
  contact: {
    heading: string;
    intro: string;
    email: string;
    copy: string;
    copied: string;
    phone: string;
  };
  footer: { nameLine: string };
  notFound: { title: string; heading: string; body: string; home: string };
}
