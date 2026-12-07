import { ArrowRight, BookOpen, Check, MessageCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { DirectorPortraitFrame } from '../components/DirectorPortraitFrame';
import { SectionHeading } from '../components/SectionHeading';
import { instituteInfo } from '../data/institute';
import { contentService } from '../services/api';
import { usePageMeta } from '../utils/usePageMeta';
import { createGeneralEnquiryURL } from '../utils/whatsapp';

export function About() {
  usePageMeta({
    title: 'About Us',
    description:
      'Learn about REBEL Spoken English, our educational mission, history, Director Kanhaiya Sir, teaching methodology, and student activities.',
  });

  const activities = contentService.getActivities();
  const books = contentService.getBooks();

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#102D91] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#FFD900]">
            About {instituteInfo.name}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl leading-tight">
            Practical English Education Built on Respect, Clarity, and Confidence.
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Guided by the motto “{instituteInfo.tagline}”, we help learners transform
            hesitation into natural spoken English and composed communication.
          </p>
        </div>
      </section>

      {/* 1. About & 2. Institute History */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <SectionHeading
              kicker="01. Institute Overview"
              title="About REBEL Spoken English"
            />
            <p className="text-base text-[#4E5568] leading-relaxed">
              {instituteInfo.name} is an educational institute dedicated to English
              language learning, spoken English fluency, communication skills, functional
              grammar, vocabulary growth, and holistic personality development.
            </p>
            <p className="text-base text-[#4E5568] leading-relaxed">
              Whether a learner is starting from beginner sentence structure, preparing
              for job or academic interviews, or looking to overcome stage hesitation,
              our classrooms prioritize clear explanation and active speaking practice.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E6F0] p-6 sm:p-8 space-y-5">
            <p className="text-sm font-semibold text-[#C00072]">
              02. Institute History
            </p>
            <h2 className="text-xl font-bold text-[#102D91]">
              Milestones & Brochure References
            </h2>
            <div className="space-y-4 pt-2 border-t border-[#E2E6F0]">
              <div>
                <p className="font-mono-tabular text-lg font-bold text-[#102D91]">
                  {instituteInfo.history.establishmentReference}
                </p>
                <p className="text-sm text-[#4E5568] mt-0.5">
                  Institute establishment year referenced in REBEL brochure materials.
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-lg font-bold text-[#102D91]">
                  {instituteInfo.history.teachingJourneyReference}
                </p>
                <p className="text-sm text-[#4E5568] mt-0.5">
                  Beginning of Director {instituteInfo.director.name}’s teaching journey
                  referenced in institute brochure materials.
                </p>
              </div>
            </div>
            <p className="text-xs text-[#4E5568] pt-3 border-t border-[#E2E6F0] leading-relaxed">
              {instituteInfo.history.verificationNote}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Mission and Vision */}
      <section className="py-16 bg-white border-y border-[#E2E6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="03. Purpose & Direction"
            title="Our Mission and Vision"
          />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-[#E2E6F0] bg-[#F8F9FC] p-6 sm:p-8 space-y-3">
              <p className="text-sm font-semibold text-[#C00072]">Mission</p>
              <h3 className="text-xl font-bold text-[#102D91]">
                Accessible, Hesitation-Free English Fluency
              </h3>
              <p className="text-sm sm:text-base text-[#4E5568] leading-relaxed">
                {instituteInfo.mission}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E6F0] bg-[#F8F9FC] p-6 sm:p-8 space-y-3">
              <p className="text-sm font-semibold text-[#650080]">Vision</p>
              <h3 className="text-xl font-bold text-[#102D91]">
                Confident Communicators in Every Field
              </h3>
              <p className="text-sm sm:text-base text-[#4E5568] leading-relaxed">
                {instituteInfo.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Director Introduction */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <DirectorPortraitFrame variant="editorial" />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <SectionHeading
              kicker="04. Director Profile"
              title={instituteInfo.director.name}
            />
            <p className="text-base text-[#4E5568] leading-relaxed">
              {instituteInfo.director.summary}
            </p>
            <p className="text-base text-[#101014] leading-relaxed">
              {instituteInfo.director.philosophy}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {instituteInfo.director.focusAreas.map((focus) => (
                <li
                  key={focus}
                  className="flex items-start gap-2.5 text-sm text-[#4E5568]"
                >
                  <Check
                    className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{focus}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Teaching Methodology */}
      <section className="py-16 bg-white border-y border-[#E2E6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="05. How We Teach"
            title="Teaching Methodology"
            description="Our sessions follow a structured progression from clarity of concepts to real-world conversational execution."
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {instituteInfo.whyChooseRebel.map((pillar, index) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#E2E6F0] p-6 space-y-2.5 bg-[#F8F9FC]"
              >
                <p className="font-mono-tabular text-xs font-semibold text-[#C00072]">
                  Step 0{index + 1}
                </p>
                <h3 className="text-lg font-bold text-[#102D91]">{pillar.title}</h3>
                <p className="text-sm text-[#4E5568] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Educational Activities */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="06. Active Learning Culture"
            title="Educational Activities"
            description="Practical speaking initiatives integrated into student life at REBEL Spoken English."
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="bg-white rounded-2xl border border-[#E2E6F0] p-5 space-y-2"
              >
                <p className="text-xs text-[#4E5568]">
                  <span className="font-mono-tabular font-semibold text-[#C00072]">
                    {activity.number}
                  </span>{' '}
                  <span aria-hidden="true">·</span> {activity.category}
                </p>
                <h3 className="text-base font-bold text-[#102D91]">{activity.title}</h3>
                <p className="text-sm text-[#4E5568] leading-relaxed">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Achievements & Publications */}
      <section className="py-16 bg-white border-y border-[#E2E6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="07. Educational Contributions"
            title="Publications & Recognition"
            description="Alongside classroom instruction, REBEL Spoken English has authored focused educational books for communication, soft skills, and fluent sentence formation."
            action={
              <Button as="link" to="/books" variant="outline" size="sm">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>View All Books</span>
              </Button>
            }
          />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {books.map((book) => (
              <div
                key={book.id}
                className="rounded-2xl border border-[#E2E6F0] bg-[#F8F9FC] p-6 space-y-2"
              >
                <p className="text-xs font-medium text-[#C00072]">{book.focusArea}</p>
                <h3 className="text-lg font-bold text-[#102D91]">{book.title}</h3>
                <p className="text-sm text-[#4E5568] leading-relaxed">
                  {book.shortDescription}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#4E5568]">
            Verified learner counts, official awards gallery photos, and client-approved
            student testimonials will be added here upon final confirmation by the
            institute.
          </p>
        </div>
      </section>

      {/* 8. Contact CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#102D91] text-white rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#FFD900]">
                08. Connect With Us
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Have Questions About Courses or Upcoming Batches?
              </h2>
              <p className="text-sm sm:text-base text-white/85">
                Reach out to our enquiry desk on WhatsApp or visit our Contact page.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                as="a"
                href={createGeneralEnquiryURL()}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </Button>
              <Button as="link" to="/contact" variant="heroOutline" size="md">
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
