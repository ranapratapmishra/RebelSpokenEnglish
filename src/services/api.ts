import { activities, type LearningActivity } from '../data/activities';
import { books, type Book } from '../data/books';
import { courses, type Course } from '../data/courses';
import { faqs, type FAQItem } from '../data/faqs';
import { classModes, demoLectures, type ClassModeInfo, type DemoLecture } from '../data/liveClasses';
import { studyMaterials, type StudyMaterial } from '../data/materials';

/**
 * Future-ready data service layer (Version 1.0 uses local static modules).
 * When backend APIs and database entities (Courses, Books, Materials, FAQs,
 * Class Schedules) are introduced in future phases, UI components remain
 * decoupled by consuming this service interface.
 */
export const contentService = {
  getCourses(): Course[] {
    return courses;
  },

  getCourseBySlug(slug: string): Course | undefined {
    return courses.find((course) => course.slug === slug);
  },

  getBooks(): Book[] {
    return books;
  },

  getActivities(): LearningActivity[] {
    return activities;
  },

  getMaterials(): StudyMaterial[] {
    return studyMaterials;
  },

  getClassModes(): ClassModeInfo[] {
    return classModes;
  },

  getDemoLectures(): DemoLecture[] {
    return demoLectures;
  },

  getFaqs(): FAQItem[] {
    return faqs;
  },
};
