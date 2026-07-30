import React from 'react';
import { Facebook, Linkedin, Twitter, Instagram } from 'lucide-react';
import { XcelerateLogoIcon } from './StarSparkle';

/**
 * Footer Component
 * Renders the bottom curved dark purple footer container with brand details, social links,
 * feature navigation lists, contact information, and copyright legal bar.
 */
export const Footer = () => {
  return (
    <footer className="relative w-full text-white mt-12 font-sans overflow-hidden">
      {/* Curved Smooth Top Dark Purple Background */}
      <div className="relative bg-gradient-to-b from-[#221066] via-[#1a0c52] to-[#100636] pt-16 pb-8 px-6 md:px-12 rounded-t-[40px] md:rounded-t-[60px] shadow-2xl border-t border-purple-500/20">
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-purple-500/20">
          
          {/* Left Column: Brand Logo, Description & Social Icons */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <XcelerateLogoIcon size={26} />
              <span className="text-xl font-extrabold tracking-tight">XCELERATE</span>
            </div>
            <p className="text-purple-200/70 text-xs md:text-sm max-w-sm leading-relaxed">
              Accelerate your technology career with project-driven learning, AI mentor assistance, and recognized industry certification tracks.
            </p>

            {/* Social Network Circular Icons */}
            <div className="flex items-center gap-3 pt-2 flex-wrap">
              <a
                href="#facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#linkedin"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#twitter"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Middle Column: Platform Features Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold tracking-wider text-white uppercase">
              Features
            </h4>
            <ul className="space-y-2 text-xs text-purple-200/80">
              <li><a href="#courses" className="hover:text-white transition-colors">Courses Catalog</a></li>
              <li><a href="#tutors" className="hover:text-white transition-colors">Find a Mentor</a></li>
              <li><a href="#leaderboard" className="hover:text-white transition-colors">Leaderboard</a></li>
              <li><a href="#certifications" className="hover:text-white transition-colors">Certifications</a></li>
            </ul>
          </div>

          {/* Right Column: Contact Details */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold tracking-wider text-white uppercase">
              Contact Us
            </h4>
            <p className="text-xs text-purple-200/80 leading-relaxed">
              support@xcelerate.edu<br />
              +1 (800) 555-0199<br />
              Silicon Valley, CA
            </p>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal Policy Links */}
        <div className="max-w-6xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-300/70">
          <p>© by Xcelerate. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
