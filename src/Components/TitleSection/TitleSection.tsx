// src/components/TitleSection.tsx
import React from 'react';

interface TitleSectionProps {
  title: string;
}

const TitleSection: React.FC<TitleSectionProps> = ({ title }) => {
  return (
    <section className="w-full bg-gray-100 py-6 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          {title}
        </h1>
      </div>
    </section>
  );
};

export default TitleSection;
