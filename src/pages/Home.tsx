import {
  ArrowRight,
  BookOpen,
  Check,
  MessageCircle,
  PlayCircle,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { CourseCard } from '../components/CourseCard';
import { DirectorPortraitFrame } from '../components/DirectorPortraitFrame';
import { SectionHeading } from '../components/SectionHeading';
import type { LearningActivity } from '../data/activities';
import { instituteInfo } from '../data/institute';
import { contentService } from '../services/api';
import { usePageMeta } from '../utils/usePageMeta';
import { createGeneralEnquiryURL } from '../utils/whatsapp';

const activityFilters: Array<'All' | LearningActivity['category']> = [
  'All',
  'Classroom',
  'Stage & Debate',
  'Experiential',
  'Recognition',
];

export function Home() {
  usePageMeta({
    title: 'Love Hindi, Speak English!',
    description:
      'REBEL Spoken English helps students, beginners, and professionals build confident spoken English, grammar, vocabulary, and personality skills under Kanhaiya Sir.',
  });

  const courses = contentService.getCourses();
  const activities = contentService.getActivities();
  const books = contentService.getBooks();

  const [activityFilter, setActivityFilter] =
    useState<'All' | LearningActivity['category']>('All');

  const visibleActivities =
    activityFilter === 'All'
      ? activities
      : activities.filter((item) => item.category === activityFilter);

  return (
    <div>
      {/* 1. Hero Section with Official Brand Gradient */}
      <section className="bg-hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm sm:text-base font-semibold text-[#FFD900] tracking-tight">
                {instituteInfo.name} <span aria-hidden="true">·</span> “{instituteInfo.tagline}”
              </p>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight text-white max-w-2xl">
                {instituteInfo.heroHeading}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
                {instituteInfo.heroSubheading}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button as="link" to="/courses" variant="primary" size="lg">
                  <span>Start Learning Now</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Button>
                <Button as="link" to="/courses" variant="heroOutline" size="lg">
                  <span>Explore Courses</span>
                </Button>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/85">
                <span>Spoken English & REBEL Fly</span>
                <span aria-hidden="true">·</span>
                <span>Online & Offline Guidance</span>
                <span aria-hidden="true">·</span>
                <span>WhatsApp Admissions Enquiry</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <DirectorPortraitFrame variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* Factual Program Architecture Strip (no unverified learner numbers) */}
      <section
        aria-label="Institute program overview"
        className="bg-white border-b border-[#E2E6F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {instituteInfo.programOverviewPoints.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#102D91]">
                  {item.value}
                </p>
                <p className="text-sm font-bold text-[#101014]">{item.label}</p>
                <p className="text-xs text-[#4E5568] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Learning Features (6 Core Pillars) */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Core Curriculum Focus"
            title="Six Pillars of Confident English Communication"
            description="Every batch combines structured language fundamentals with active daily speaking so learners build lasting fluency."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {instituteInfo.learningFeatures.map((feature) => (
              <div
                key={feature.number}
                className="bg-white rounded-2xl border border-[#E2E6F0] p-6 space-y-3"
              >
                <p className="font-mono-tabular text-sm font-semibold text-[#C00072]">
                  {feature.number}
                </p>
                <h3 className="text-lg font-bold text-[#102D91]">{feature.title}</h3>
                <p className="text-sm text-[#4E5568] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Popular Courses */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#E2E6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Programs"
            title="Explore Our Popular Courses"
            description="Choose the course track that matches your current speaking comfort and communication goals."
            action={
              <Button as="link" to="/courses" variant="outline" size="sm">
                <span>View All Courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Teacher Introduction — Kanhaiya Sir */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <DirectorPortraitFrame variant="editorial" />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#C00072]">
                  Meet Our Director
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D91]">
                  Guided by {instituteInfo.director.name}
                </h2>
              </div>

              <p className="text-base text-[#4E5568] leading-relaxed">
                {instituteInfo.director.summary}
              </p>
              <p className="text-base text-[#101014] leading-relaxed">
                {instituteInfo.director.philosophy}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {instituteInfo.director.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-start gap-2.5 text-sm text-[#101014]"
                  >
                    <Check
                      className="w-4 h-4 text-[#102D91] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-[#4E5568]">
                {instituteInfo.history.verificationNote}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Button as="link" to="/about" variant="secondary" size="md">
                  <span>About {instituteInfo.name}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button as="link" to="/books" variant="outline" size="md">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Explore {books.length} Authored Books</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose REBEL */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#E2E6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Teaching Approach"
            title="Why Students Choose REBEL Spoken English"
            description="Practical classroom engagement paired with structured grammar, regular speaking drills, and personality grooming."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {instituteInfo.whyChooseRebel.map((item, idx) => (
              <div
                key={item.title}
                className="pt-5 border-t border-[#E2E6F0] space-y-2"
              >
                <p className="font-mono-tabular text-xs font-medium text-[#4E5568]">
                  0{idx + 1}
                </p>
                <h3 className="text-lg font-bold text-[#102D91]">{item.title}</h3>
                <p className="text-sm text-[#4E5568] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Learning Activities (All 8 Activities with Interactive Category Filter) */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Beyond Textbooks"
            title="Practical Learning Activities"
            description="True fluency grows when you speak in front of peers, debate real topics, and practice in real-world environments."
          />

          <div
            role="tablist"
            aria-label="Filter learning activities"
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E2E6F0] rounded-xl"
          >
            {activityFilters.map((filter) => {
              const active = activityFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActivityFilter(filter)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#102D91] text-white'
                      : 'text-[#4E5568] hover:text-[#102D91] hover:bg-[#F3F5FB]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleActivities.map((activity) => (
              <article
                key={activity.id}
                className="bg-white rounded-2xl border border-[#E2E6F0] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <p className="text-xs text-[#4E5568]">
                    <span className="font-mono-tabular font-semibold text-[#C00072]">
                      {activity.number}
                    </span>{' '}
                    <span aria-hidden="true">·</span> {activity.category}
                  </p>
                  <h3 className="text-base font-bold text-[#102D91]">
                    {activity.title}
                  </h3>
                  <p className="text-sm text-[#4E5568] leading-relaxed">
                    {activity.description}
                  </p>
                </div>
                <p className="pt-3 border-t border-[#E2E6F0] text-xs font-medium text-[#101014]">
                  Outcome: {activity.outcome}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom Conversion Band: Demo Lectures & WhatsApp Enquiry */}
      <section className="bg-[#102D91] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#FFD900]">
              Ready to Begin Your Spoken English Journey?
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Watch a Demo Lecture or Enquire About Upcoming Batches
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Connect directly with REBEL Spoken English on WhatsApp for batch schedules,
              confirmed fees, and course guidance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              as="a"
              href={createGeneralEnquiryURL()}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </Button>
            <Button as="link" to="/live-classes" variant="heroOutline" size="lg">
              <PlayCircle className="w-5 h-5" aria-hidden="true" />
              <span>Watch Demo Info</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
