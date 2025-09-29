
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-8">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
        Marketing Campaign Budget
      </h1>
      <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
        A detailed, bottom-up project budget for the 3-month product launch marketing campaign.
      </p>
    </header>
  );
};
