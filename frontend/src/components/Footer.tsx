'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Globe, Share2, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="inline-block bg-white px-4 py-2 rounded-2xl border border-slate-200/80 shadow-md">
              <img
                src="/images/mint-logo.png"
                alt="Ministry of Innovation and Technology Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              National Innovation & Startup Collaboration Platform by the Ministry of Innovation and Technology. Connecting Ethiopian startups, software innovators, and experienced mentors to build solutions for real-world impact.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/" className="hover:text-amber-400 transition-colors">Home</Link></li>
              <li><Link href="/challenges" className="hover:text-amber-400 transition-colors">Challenges Marketplace</Link></li>
              <li><Link href="/dashboard" className="hover:text-amber-400 transition-colors">Role Dashboard</Link></li>
              <li><Link href="/about" className="hover:text-amber-400 transition-colors">About MInT Initiative</Link></li>
              <li><Link href="/contact" className="hover:text-amber-400 transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Connect With Us
            </h4>
            <div className="flex items-center gap-2">
              <a href="https://mint.gov.et" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-slate-800 hover:bg-[#006877] text-slate-300 hover:text-white transition-all" title="Official MInT Portal">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-[#006877] text-slate-300 hover:text-white transition-all" title="Share Platform">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-[#006877] text-slate-300 hover:text-white transition-all" title="External Portal">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              contact@innohub.mint.gov.et
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-xs text-slate-500">
          © 2026 Ministry of Innovation and Technology — InnoHub. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
