import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center space-y-2">
      <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-full mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
        ระบบพอตกราฟเสาเข็ม
      </h1>
      <p className="text-slate-500 max-w-lg mx-auto">
        Pile Eccentricity Plotter &mdash; Interaction Diagram for Standard Square Piles
      </p>
    </header>
  );
};