import React from 'react';

export const BotanicalDivider: React.FC = () => {
  return (
    <div className="max-w-[1160px] mx-auto px-5 md:px-8" aria-hidden="true">
      <div className="flex items-center justify-center gap-6 py-4">
        <span className="flex-1 h-px bg-dark-espresso/14" />
        <svg
          className="text-deep-burgundy/80 shrink-0"
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 24V7"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M14 14C14 14 9 13.5 7 9.5C11 8.5 14 11.5 14 14Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M14 17C14 17 19 16.5 21 12.5C17 11.5 14 14.5 14 17Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M14 8C14 8 11.5 5 14 3C16.5 5 14 8 14 8Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
        <span className="flex-1 h-px bg-dark-espresso/14" />
      </div>
    </div>
  );
};
