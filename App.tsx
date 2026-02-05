'use client';

import React from 'react';
import ContentGrowthDashboard from './components/ContentGrowthDashboard';

export default function App() {
  return (
    <div className="w-full h-screen flex justify-center items-center bg-background-dark overflow-hidden">
      <ContentGrowthDashboard />
    </div>
  );
}