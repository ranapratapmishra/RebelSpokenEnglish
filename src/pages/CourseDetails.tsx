import {
  ArrowLeft,
  BookOpen,
  Check,
  Clock,
  MessageCircle,
  PlayCircle,
  Users,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { contentService } from '../services/api';
import { usePageMeta } from '../utils/usePageMeta';
import { createCourseEnquiryURL, createDemoEnquiryURL } from '../utils/whatsapp';

export function CourseDetails() {
  const { slug } = useParams<{ slug: string }>();
  const course = slug ? contentService.getCourseBySlug(slug) : undefined;

  usePageMeta({
    title: course ? course.title : 'Course Not Found',
    description: course
      ? course.description
      : 'Explore available REBEL Spoken English courses and batch enquiries.',
  });

  if (!course) {
    return (
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <p className="text-sm font-semibold text-[#C00072]">Course Not Found</p>
          <h1 className="text-3xl font-bold text-[#102D91]">
            We could not find that course track.
          </h1>
          <p className="text-base text-[#4E5568]">
            Please browse our active courses to inspect full outlines, demo lectures,
            and WhatsApp enquiry options.
          </p>
          <div className="pt-2">
            <Button as="link" to="/courses" variant="primary" size="md">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Courses</span>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      {/* Course Banner */}
      <section
        className="text-white py-14 sm:py-16"
        style={{ backgroundColor: course.accentColor }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm text-white/85 hover:text-[#FFD900] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Courses</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-sm font-semibold text-[#FFD900]">
                {course.category} <span aria-hidden="true">·</span> {course.level}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                {course.title}
              </h1>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
                {course.shortTagline} — {course.description}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Button
                as="a"
                href={createCourseEnquiryURL(course.title)}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Enroll via WhatsApp</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Sidebar */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Detailed Curriculum Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Overview & Objectives */}
            <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 sm:p-8 space-y-5">
              <h2 className="text-2xl font-bold text-[#102D91]">
                Course Overview & Objectives
              </h2>
              <p className="text-base text-[#4E5568] leading-relaxed">
                {course.overview}
              </p>
              <div className="pt-4 border-t border-[#E2E6F0]">
                <h3 className="text-sm font-bold text-[#101014] mb-3">
                  Core Objectives
                </h3>
                <ul className="space-y-2.5">
                  {course.objectives.map((item) => (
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
            </div>

            {/* Course Structure */}
            <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#102D91]">
                  Course Structure & Topics Covered
                </h2>
                <p className="text-xs text-[#4E5568] mt-1.5">
                  {course.syllabusStatusNote}
                </p>
              </div>

              <div className="space-y-5">
                {course.structure.map((module) => (
                  <div
                    key={module.phase}
                    className="rounded-xl border border-[#E2E6F0] bg-[#F8F9FC] p-5 space-y-3"
                  >
                    <p className="font-mono-tabular text-xs font-semibold text-[#C00072]">
                      {module.phase}
                    </p>
                    <h3 className="text-lg font-bold text-[#102D91]">
                      {module.title}
                    </h3>
                    <ul className="space-y-2">
                      {module.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2 text-sm text-[#4E5568]"
                        >
                          <Check
                            className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E2E6F0]">
                <h3 className="text-sm font-bold text-[#101014] mb-3">
                  Key Focus Areas
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {course.topicsCovered.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-sm text-[#4E5568]"
                    >
                      <BookOpen
                        className="w-4 h-4 text-[#C00072] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Target Audience & Methodology */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 space-y-4">
                <div className="flex items-center gap-2 text-[#102D91]">
                  <Users className="w-5 h-5" aria-hidden="true" />
                  <h2 className="text-lg font-bold">Target Audience</h2>
                </div>
                <ul className="space-y-2.5">
                  {course.targetAudience.map((audience) => (
                    <li
                      key={audience}
                      className="flex items-start gap-2 text-sm text-[#4E5568]"
                    >
                      <Check
                        className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{audience}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#102D91]">
                  Learning Methodology
                </h2>
                <ul className="space-y-2.5">
                  {course.methodology.map((method) => (
                    <li
                      key={method}
                      className="flex items-start gap-2 text-sm text-[#4E5568]"
                    >
                      <Check
                        className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{method}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Available Demo Lectures */}
            <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-[#102D91]">
                  Available Demo Lectures
                </h2>
                <Button as="link" to="/live-classes" variant="outline" size="sm">
                  <span>All Demo Lectures</span>
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.demoLectures.map((demo) => (
                  <div
                    key={demo.title}
                    className="rounded-xl border border-[#E2E6F0] bg-[#F8F9FC] p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#C00072]">{demo.format}</p>
                      <h3 className="text-base font-bold text-[#101014]">
                        {demo.title}
                      </h3>
                      <p className="text-xs text-[#4E5568] leading-relaxed">
                        {demo.focus}
                      </p>
                    </div>
                    <Button
                      as="a"
                      href={createDemoEnquiryURL(demo.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="sm"
                    >
                      <PlayCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Request Demo Link</span>
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Summary & Fee Card */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 space-y-5">
              <h2 className="text-lg font-bold text-[#102D91]">
                Batch & Fee Information
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-2.5 pb-3 border-b border-[#E2E6F0]">
                  <Clock
                    className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#4E5568]">Duration</p>
                    <p className="font-bold text-[#101014]">{course.duration}</p>
                    <p className="text-xs text-[#4E5568] mt-1">{course.durationNote}</p>
                  </div>
                </div>

                <div className="pb-3 border-b border-[#E2E6F0] space-y-2">
                  <p className="text-xs text-[#4E5568]">Fee Structure Reference</p>
                  <p className="font-mono-tabular font-bold text-[#101014]">
                    {course.feeReference.oneTime}
                  </p>
                  <p className="font-mono-tabular text-xs text-[#4E5568]">
                    {course.feeReference.installment}
                  </p>
                  <p className="text-xs text-[#4E5568] leading-relaxed pt-1">
                    {course.feeReference.verificationNote}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  as="a"
                  href={createCourseEnquiryURL(course.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </Button>
                <Button
                  as="link"
                  to="/contact"
                  variant="outline"
                  size="md"
                  className="w-full"
                >
                  <span>Contact Admissions Desk</span>
                </Button>
              </div>

              <p className="text-xs text-[#4E5568] leading-relaxed">
                Note: Opening WhatsApp initiates a direct admission enquiry and does not
                automatically complete course enrollment.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
