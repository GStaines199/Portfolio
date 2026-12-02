import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'> | CollectionEntry<'reviewProjects'>;

export const name = 'George Staines';
export const linkedin = 'https://linkedin.com/in/george-staines';
export const isRelease = process.env.PORTFOLIO_MODE === 'release';

export const contact: { email?: string; mobile?: string; github?: string } = {
  email: 'g.m.staines004@gmail.com',
  mobile: '+61 417 584 166',
  github: 'https://github.com/GStaines199',
};
export const cvApproved = true;

export const categories = ['Robotics', 'Embedded systems', 'Mechanical design', 'Control systems', 'Software', 'AI', 'Research'] as const;

export function pathTo(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export function projectAsset(project: Project, path: string) {
  return pathTo(project.collection === 'reviewProjects' ? `review-media/${project.id}/${path}` : path);
}

export async function getProjects() {
  const approved = await getCollection('projects');
  if (isRelease && !approved.some((project) => project.data.featured)) {
    throw new Error('Approve at least one featured project before building the public site.');
  }
  const entries = new Map<string, Project>(approved.map((entry) => [entry.id, entry]));
  if (!isRelease) {
    for (const entry of await getCollection('reviewProjects')) {
      if (!entries.has(entry.id)) entries.set(entry.id, entry);
    }
  }
  return [...entries.values()].sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'en-AU'));
}
