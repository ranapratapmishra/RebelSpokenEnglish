import { BookOpen, Mic, Users } from 'lucide-react';
import { instituteInfo } from '../data/institute';

interface DirectorPortraitFrameProps {
  imageSrc?: string;
  variant?: 'hero' | 'editorial';
}

export function DirectorPortraitFrame({
  imageSrc,
  variant = 'hero',
}: DirectorPortraitFrameProps) {
  const isHero = variant === 'hero';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${
        isHero
          ? 'bg-[#101014]/25 border border-white/25 backdrop-blur-xs text-white'
          : 'bg-white border border-[#E2E6F0] text-[#101014]'
      }`}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={`${instituteInfo.director.name} — ${instituteInfo.director.role}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover min-h-[340px]"
        />
      ) : (
        <div className="p-6 sm:p-8 flex flex-col justify-between h-full min-h-[340px]">
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-current/15">
            <div>
              <p
                className={`text-xs font-medium ${
                  isHero ? 'text-[#FFD900]' : 'text-[#C00072]'
                }`}
              >
                Director & Lead Educator
              </p>
              <h3
                className={`text-2xl font-bold mt-1 ${
                  isHero ? 'text-white' : 'text-[#102D91]'
                }`}
              >
                {instituteInfo.director.name}
              </h3>
            </div>
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center font-display font-extrabold text-lg shrink-0 ${
                isHero
                  ? 'bg-[#FFD900] text-[#102D91]'
                  : 'bg-[#102D91] text-[#FFD900]'
              }`}
              aria-hidden="true"
            >
              KS
            </div>
          </div>

          <div className="my-6 flex flex-col items-center justify-center py-6 px-4 rounded-xl border border-current/15 bg-current/[0.04]">
            <svg
              viewBox="0 0 180 120"
              className="w-40 h-28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle
                cx="90"
                cy="42"
                r="22"
                fill={isHero ? 'rgba(255,217,0,0.22)' : 'rgba(16,45,145,0.12)'}
                stroke={isHero ? '#FFD900' : '#102D91'}
                strokeWidth="2.5"
              />
              <path
                d="M46 106C46 83.9086 65.6995 68 90 68C114.3 68 134 83.9086 134 106"
                fill={isHero ? 'rgba(255,255,255,0.12)' : 'rgba(16,45,145,0.08)'}
                stroke={isHero ? '#FFFFFF' : '#102D91'}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M78 72L90 88L102 72"
                stroke={isHero ? '#FFD900' : '#C00072'}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="130"
                y="22"
                width="32"
                height="24"
                rx="4"
                stroke={isHero ? '#FFD900' : '#650080'}
                strokeWidth="2"
              />
              <path
                d="M137 31H155M137 37H149"
                stroke={isHero ? '#FFD900' : '#650080'}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <p
              className={`text-sm font-medium mt-3 text-center ${
                isHero ? 'text-white' : 'text-[#102D91]'
              }`}
            >
              “{instituteInfo.tagline}”
            </p>
            <p
              className={`text-xs mt-1 text-center ${
                isHero ? 'text-white/75' : 'text-[#4E5568]'
              }`}
            >
              Official director portrait asset ready for final publication
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-current/15 text-xs">
            <div className="flex flex-col gap-1">
              <Mic className={`w-4 h-4 ${isHero ? 'text-[#FFD900]' : 'text-[#102D91]'}`} aria-hidden="true" />
              <span className="font-semibold">Spoken Fluency</span>
            </div>
            <div className="flex flex-col gap-1">
              <Users className={`w-4 h-4 ${isHero ? 'text-[#FFD900]' : 'text-[#102D91]'}`} aria-hidden="true" />
              <span className="font-semibold">Debate & GD</span>
            </div>
            <div className="flex flex-col gap-1">
              <BookOpen className={`w-4 h-4 ${isHero ? 'text-[#FFD900]' : 'text-[#102D91]'}`} aria-hidden="true" />
              <span className="font-semibold">3 Authored Books</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
