import { Check, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { CourseCard } from '../components/CourseCard';
import { SectionHeading } from '../components/SectionHeading';
import type { Course } from '../data/courses';
import { instituteInfo } from '../data/institute';
import { contentService } from '../services/api';
import { usePageMeta } from '../utils/usePageMeta';
import { createGeneralEnquiryURL } from '../utils/whatsapp';

const categoryTabs: Array<'All' | Course['category']> = [
  'All',
  'Spoken English',
  'REBEL Fly',
];

export function Courses() {
  usePageMeta({
    title: 'Courses',
    description:
      'Explore REBEL Spoken English and REBEL Fly courses—review duration, learning outcomes, fee references, and enquire directly on WhatsApp.',
  });

  const courses = contentService.getCourses();
  const [selectedCategory, setSelectedCategory] =
    useState<'All' | Course['category']>('All');

  const filteredCourses =
    selectedCategory === 'All'
      ? courses
      : courses.filter((course) => course.category === selectedCategory);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#102D91] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#FFD900]">Course Catalog</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl leading-tight">
            Courses Built for Real-World Spoken Fluency
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Explore our two primary learning tracks—REBEL Spoken English and REBEL
            Fly—and connect with our admissions desk for confirmed batch schedules.
          </p>
        </div>
      </section>

      {/* Filter & Course Listing */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter courses by category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E2E6F0] rounded-xl"
            >
              {categoryTabs.map((tab) => {
                const active = selectedCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(tab)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#102D91] text-white'
                        : 'text-[#4E5568] hover:text-[#102D91] hover:bg-[#F3F5FB]'
                    }`}
                  >
                    {tab === 'All' ? 'All Courses' : tab}
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-[#4E5568]">
              Showing <span className="font-mono-tabular font-semibold text-[#101014]">{filteredCourses.length}</span>{' '}
              {filteredCourses.length === 1 ? 'program' : 'programs'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Fee & Batch Guidance Table */}
      <section className="py-14 sm:py-16 bg-white border-y border-[#E2E6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            kicker="Admissions & Fee Guidance"
            title="Transparent Course & Fee Overview"
            description="Brochure references are listed below for convenience. Always confirm active batch fees, instalment options, and detailed syllabi with the institute via WhatsApp."
          />

          <div className="overflow-x-auto rounded-2xl border border-[#E2E6F0]">
            <table className="w-full text-left border-collapse bg-white">
              <thead>
                <tr className="bg-[#F8F9FC] border-b border-[#E2E6F0] text-xs font-semibold text-[#102D91]">
                  <th className="py-4 px-5">Course</th>
                  <th className="py-4 px-5">Duration Reference</th>
                  <th className="py-4 px-5">One-Time Reference</th>
                  <th className="py-4 px-5">Instalment Reference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6F0] text-sm">
                {courses.map((course) => (
                  <tr key={course.id}>
                    <td className="py-4 px-5 font-bold text-[#101014] whitespace-nowrap">
                      {course.title}
                    </td>
                    <td className="py-4 px-5 text-[#4E5568]">{course.duration}</td>
                    <td className="py-4 px-5 font-mono-tabular text-[#101014]">
                      {course.feeReference.oneTime}
                    </td>
                    <td className="py-4 px-5 font-mono-tabular text-[#4E5568]">
                      {course.feeReference.installment}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#4E5568] leading-relaxed">
            Important: Clicking “Enroll Now” opens a course-specific WhatsApp enquiry
            message. Opening WhatsApp does not complete admission or process an online
            payment—our team confirms official enrollment steps directly with you.
          </p>
        </div>
      </section>

      {/* Who Should Join */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <SectionHeading
              kicker="Who Can Join"
              title="Designed for Learners at Every Starting Point"
            />
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {instituteInfo.targetAudience.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#4E5568]"
                >
                  <Check
                    className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E6F0] p-6 sm:p-8 space-y-4">
            <h3 className="text-xl font-bold text-[#102D91]">
              Unsure Which Track Fits You Best?
            </h3>
            <p className="text-sm text-[#4E5568] leading-relaxed">
              Message us on WhatsApp with your current comfort level and learning goal,
              and we will help you choose between REBEL Spoken English and REBEL Fly.
            </p>
            <Button
              as="a"
              href={createGeneralEnquiryURL()}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              className="w-full"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Ask Course Advisor on WhatsApp</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
