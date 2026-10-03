import React from "react";

interface HeadingProps {
  title: string;
  description: string;
}

const Heading: React.FC<HeadingProps> = ({ title, description }) => (
  <div className="w-full max-w-4xl text-center relative">
    <div className="flex items-center justify-center gap-2 sm:gap-4 mb-4">
      <div className="flex-1 max-w-[40px] sm:max-w-[100px] md:max-w-[200px] h-[2px] bg-black dark:bg-white rounded" />
      <h2 className="text-xl sm:text-2xl md:text-4xl leading-tight font-extrabold text-black dark:text-white px-2 sm:px-4 text-center">
        {title}
      </h2>
      <div className="flex-1 max-w-[40px] sm:max-w-[100px] md:max-w-[200px] h-[2px] bg-black dark:bg-white rounded" />
    </div>
    <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base font-normal max-w-2xl mx-auto">
      {description}
    </p>
  </div>
);

export default Heading;
