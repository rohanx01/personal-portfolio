// src/app/page.tsx (expanded)
'use client';
import { useState } from 'react';
import Experience from '@/components/Experience';
import ClassicPortfolio from '@/components/ClassicPortfolio';

export default function Home() {
  const [view, setView] = useState('choice');

  if (view === 'experience') {
    return <Experience />;
  }

  if (view === 'classic') {
    return <ClassicPortfolio />;
  }

  // This is the choice screen
  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-black text-white">
      <h1 className="text-4xl mb-8">Welcome</h1>
      <div className="space-x-4">
        <button 
          onClick={() => setView('experience')}
          className="px-6 py-2 bg-blue-600 rounded hover:bg-blue-500 transition-colors"
        >
          Start Driving
        </button>
        <button 
          onClick={() => setView('classic')}
          className="px-6 py-2 border rounded hover:bg-gray-800 transition-colors"
        >
          Classic Site
        </button>
      </div>
    </div>
  );
}