interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="8" fill="#FFD900" />
      <path
        d="M11 29V11H21.2C25.5 11 28.4 13.4 28.4 17.1C28.4 19.9 26.8 21.9 24.1 22.8L29.2 29H23.7L19.3 23.4H15.8V29H11ZM15.8 19.6H20.6C22.4 19.6 23.5 18.7 23.5 17.1C23.5 15.6 22.4 14.8 20.6 14.8H15.8V19.6Z"
        fill="#102D91"
      />
      <rect x="29" y="11" width="3.5" height="3.5" rx="1" fill="#F00016" />
    </svg>
  );
}
