import { courses as typedCourses, type Course as TypedCourse, type ModuleDef, type Lang } from './curriculum';

export type Concept = { name: string; mastery: number };
export type Module = { id: string; title: string; duration: string; concepts: Concept[]; resource: string; video: string };
export type Course = { id: string; title: string; category: string; description: string; color: string; icon: string; progress: number; modules: Module[] };

// Backward-compatible courses array using English strings
export const courses: Course[] = typedCourses.map((c) => ({
  id: c.id,
  title: c.title.en,
  category: c.category,
  description: c.description.en,
  color: c.color,
  icon: c.icon,
  progress: 0,
  modules: c.modules.map((m) => ({
    id: m.id,
    title: m.title.en,
    duration: m.duration,
    concepts: m.concepts.map((name) => ({ name, mastery: 0 })),
    resource: m.resourceTitle.en,
    video: m.videos.en,
  })),
}));

export * from './curriculum';
