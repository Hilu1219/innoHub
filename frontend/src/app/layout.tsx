'use client';

import React, { useState } from 'react';
import './globals.css';
import { AppProvider, useApp } from '../context/AppContext';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SolutionModal } from '../components/SolutionModal';
import { CreateChallengeModal } from '../components/CreateChallengeModal';
import { AuthModal } from '../components/AuthModal';
import { CheckCircle } from 'lucide-react';

function ShellContent({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { selectedChallenge, setSelectedChallenge, notificationMessage } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] relative">
      {/* Toast Notification Popup */}
      {notificationMessage && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span className="text-xs font-semibold">{notificationMessage}</span>
        </div>
      )}

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="lg:pl-[270px] flex-1 flex flex-col min-h-screen">
        <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
        <Footer />
      </div>

      {/* Global Interactive Modals */}
      <SolutionModal
        challenge={selectedChallenge}
        onClose={() => setSelectedChallenge(null)}
      />
      <CreateChallengeModal />
      <AuthModal />
    </div>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>InnoHub — Ministry of Innovation & Technology</title>
        <meta name="description" content="National Innovation Platform connecting Ethiopian Startups, Innovators, and Mentors." />
      </head>
      <body>
        <AppProvider>
          <ShellContent>{children}</ShellContent>
        </AppProvider>
      </body>
    </html>
  );
}
