import { profile, type Mode } from './profile';

export { profile };
export type { Mode };

export const projectById = (id: string) => profile.projects.find((p) => p.id === id);

export const projectsForMode = (mode: Mode) =>
  [...profile.projects].sort((a, b) => a.order[mode] - b.order[mode]);
