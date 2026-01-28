
import React from 'react';

const LeafIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 text-green-500"
    viewBox="0 0 20 20"
    fill="currentColor"
    {...props}
  >
    <path
      fillRule="evenodd"
      d="M15.122 3.89a1 1 0 00-1.414 0l-6.23 6.23a1 1 0 000 1.414l.707.707a1 1 0 001.414 0l.354-.353a1 1 0 011.414 0l.707.707a1 1 0 001.414 0l3.182-3.182a1 1 0 000-1.414l-2.121-2.121zM5.768 9.879a1 1 0 01-1.414 0L3.232 8.757a1 1 0 010-1.414L5.353 5.222a1 1 0 011.414 0l2.121 2.121a1 1 0 010 1.414l-.707.707a1 1 0 01-1.414 0l-.353-.353a1 1 0 00-1.414 0l.707.707z"
      clipRule="evenodd"
    />
    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM3.464 5.536a6 6 0 118.486 8.486A6 6 0 013.464 5.536z" />
  </svg>
);

export const Header: React.FC = () => {
  return (
    <header className="w-full text-center py-8 px-4">
      <div className="inline-flex items-center gap-4">
        <LeafIcon />
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white tracking-tight">
          AgroAI<span className="text-green-500">.</span> Crop Disease Detector
        </h1>
      </div>
    </header>
  );
};
