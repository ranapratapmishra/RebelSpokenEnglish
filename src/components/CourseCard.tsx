import { ArrowRight, Check, Clock, MessageCircle } from 'lucide-react';
import type { Course } from '../data/courses';
import { createCourseEnquiryURL } from '../utils/whatsapp';
import { Button } from './Button';

interface CourseCardProps {
  course: Course;
  compact?: boolean;
}

export function CourseCard({ course, compact = false }: CourseCardProps) {
  return (
    <article className="bg-white rounded-2xl border border-[#E2E6F0] flex flex-col justify-between overflow-hidden transition-colors duration-150 hover:border-[#102D91]/40">
      <div>
        {/* Clean editorial visual header */}
        <div
          className="px-6 py-5 text-white flex items-end justify-between gap-4"
          style={{ backgroundColor: course.accentColor }}
        >
          <div>
            <p className="text-xs text-[#FFD900] font-medium">
              {course.category} <span aria-hidden="true">·</span> {course.level}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold mt-1 text-white">
              {course.title}
            </h3>
          </div>
          <span className="font-mono-tabular text-xs text-white/75 shrink-0">
            0{course.id}
          </span>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm font-semibold text-[#102D91]">{course.shortTagline}</p>
          <p className="text-sm sm:text-base text-[#4E5568] leading-relaxed">
            {course.description}
          </p>

          <div className="pt-4 border-t border-[#E2E6F0] grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-[#4E5568]">Duration</p>
                <p className="font-semibold text-[#101014]">{course.duration}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-[#4E5568]">Fee Reference</p>
              <p className="font-semibold text-[#101014] font-mono-tabular">
                {course.feeReference.oneTime}
              </p>
            </div>
          </div>

          {!compact && (
            <div className="pt-4 border-t border-[#E2E6F0]">
              <p className="text-xs font-semibold text-[#102D91] mb-2.5">
                Key Learning Outcomes
              </p>
              <ul className="space-y-2">
                {course.outcomes.slice(0, 3).map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2 text-sm text-[#4E5568]"
                  >
                    <Check
                      className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-3">
        <Button
          as="link"
          to={`/courses/${course.slug}`}
          variant="outline"
          size="sm"
          className="flex-1"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
        <Button
          as="a"
          href={createCourseEnquiryURL(course.title)}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="sm"
          className="flex-1"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Enroll Now</span>
        </Button>
      </div>
    </article>
  );
}
