
import React from 'react';
import { LegalPageSlug } from '../services/router';

interface FooterProps {
  onNavigateLegal?: (page: LegalPageSlug) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigateLegal }) => {
  const handleLegalClick = (e: React.MouseEvent<HTMLAnchorElement>, page: LegalPageSlug) => {
    if (onNavigateLegal) {
      e.preventDefault();
      onNavigateLegal(page);
    }
  };

  return (
    <footer className="bg-[#111] text-[#777] py-12 text-center text-[13px] border-t border-[#222]">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="mb-5 flex flex-wrap justify-center gap-4 text-[#999]">
            <a href="/about" onClick={(e) => handleLegalClick(e, 'about')} className="hover:text-white transition-colors">About Us</a> | 
            <a href="/contact" onClick={(e) => handleLegalClick(e, 'contact')} className="hover:text-white transition-colors">Contact Us</a> | 
            <a href="/privacy-policy" onClick={(e) => handleLegalClick(e, 'privacy-policy')} className="hover:text-white transition-colors">Privacy Policy</a> | 
            <a href="/terms-of-use" onClick={(e) => handleLegalClick(e, 'terms-of-use')} className="hover:text-white transition-colors">Terms of Use</a> | 
            <a href="/disclaimer" onClick={(e) => handleLegalClick(e, 'disclaimer')} className="hover:text-white transition-colors">Disclaimer &amp; Credits</a>
          </div>
          <p className="max-w-3xl mx-auto mb-3 text-[12px] text-[#8a8a8a] leading-relaxed">
            Historical and biographical images are sourced from Wikimedia Commons and used under Public Domain or Creative Commons (CC BY / CC BY-SA) licenses.
          </p>
          <p className="opacity-60">On This Day Archive | All Rights Reserved © 2026</p>
        </div>
      </footer>
  );
};

export default Footer;
