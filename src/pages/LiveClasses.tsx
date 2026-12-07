import {
  Check,
  ExternalLink,
  MessageCircle,
  Monitor,
  PlayCircle,
  Users,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { contentService } from '../services/api';
import { usePageMeta } from '../utils/usePageMeta';
import { createDemoEnquiryURL, createGeneralEnquiryURL } from '../utils/whatsapp';

export function LiveClasses() {
  usePageMeta({
    title: 'Live Classes & Demo Lectures',
    description:
      'Explore online and offline class opportunities at REBEL Spoken English, watch demo lecture previews on YouTube, and enquire about upcoming batches.',
  });

  const classModes = contentService.getClassModes();
  const demoLectures = contentService.getDemoLectures();

  return (
    <div>
      {/* Header */}
      <section className="bg-[#102D91] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#FFD900]">
            Online & Offline Learning
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl leading-tight">
            Live Classes & Demo Lectures
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Learn how our online guidance and offline classroom sessions operate,
            explore YouTube demo lectures, and request upcoming batch timings on
            WhatsApp.
          </p>
        </div>
      </section>

      {/* Online & Offline Opportunities */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            kicker="Learning Modes"
            title="Choose the Learning Environment That Fits Your Schedule"
            description="REBEL Spoken English shares information for both remote online learners and in-person classroom participants."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {classModes.map((item) => {
              const isOnline = item.id === 'online';
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E2E6F0] p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#F3F5FB] text-[#102D91] flex items-center justify-center shrink-0">
                        {isOnline ? (
                          <Monitor className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <Users className="w-5 h-5" aria-hidden="true" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#C00072]">
                          {item.mode}
                        </p>
                        <h3 className="text-xl font-bold text-[#102D91]">
                          {item.headline}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[#4E5568] leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="space-y-2.5 pt-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-[#4E5568]"
                        >
                          <Check
                            className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E2E6F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#4E5568]">
                      <span className="font-semibold text-[#101014]">Ideal for:</span>{' '}
                      {item.idealFor}
                    </p>
                    <Button
                      as="a"
                      href={createDemoEnquiryURL(`${item.mode} Schedule`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="sm"
                    >
                      <span>Check Timings</span>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Demo Lectures */}
      <section className="py-14 sm:py-16 bg-white border-y border-[#E2E6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            kicker="Experience Our Teaching Style"
            title="Demo Lectures & YouTube Sessions"
            description="Explore core demo lecture themes before enrolling. Watch sessions on YouTube or ask for the latest official demo link on WhatsApp."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {demoLectures.map((lecture, idx) => (
              <article
                key={lecture.id}
                className="rounded-2xl border border-[#E2E6F0] bg-[#F8F9FC] flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Editorial Lecture Preview Header */}
                  <div className="bg-[#102D91] text-white p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-white/80">
                      <span className="text-[#FFD900] font-medium">
                        {lecture.topicArea}
                      </span>
                      <span className="font-mono-tabular">Demo 0{idx + 1}</span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-white">
                      {lecture.title}
                    </h3>
                    <p className="text-xs text-white/80">Speaker: {lecture.speaker}</p>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-sm text-[#4E5568] leading-relaxed">
                      {lecture.description}
                    </p>
                    <ul className="space-y-2">
                      {lecture.takeaways.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#101014]"
                        >
                          <Check
                            className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-[#4E5568] pt-2 border-t border-[#E2E6F0]">
                      {lecture.linkNote}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 flex flex-col gap-2.5">
                  <Button
                    as="a"
                    href={lecture.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                    className="w-full"
                  >
                    <PlayCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Watch Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    as="a"
                    href={createDemoEnquiryURL(lecture.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Request Official Link</span>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Class Information & Enrollment CTA */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E2E6F0] p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#C00072]">
                Batch Timings & Platform Note
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102D91]">
                Get Current Batch Schedules Directly on WhatsApp
              </h2>
              <p className="text-sm sm:text-base text-[#4E5568] leading-relaxed">
                In this release, demo lectures are hosted via YouTube and live batch
                schedules are confirmed directly through our enquiry desk. Automated
                live-class booking and integrated video streaming are planned for future
                platform updates.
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
                <span>Enquire About Batches</span>
              </Button>
              <Button as="link" to="/courses" variant="outline" size="md">
                <span>Explore Courses</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
