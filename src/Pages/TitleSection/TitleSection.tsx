import React from "react";

interface TitleSectionProps {
  title: string;
}

const TitleSection: React.FC<TitleSectionProps> = ({ title }) => {
  return (
    <section className="bg-base-100 py-6 px-4 md:px-8">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-primary">{title}</h1>
      </div>
    </section>
  );
};

export default TitleSection;
