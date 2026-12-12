import React from 'react';
import { LegalPageSlug } from '../services/router';

interface LegalPagesProps {
  page: LegalPageSlug;
  onBack: () => void;
  onNavigateLegal: (page: LegalPageSlug) => void;
}

const LegalPages: React.FC<LegalPagesProps> = ({ page, onBack, onNavigateLegal }) => {

  return (
    <div className="max-w-[980px] mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="group flex items-center gap-2.5 bg-white dark:bg-[#21262d] border border-gray-300 dark:border-gray-700 hover:border-[#0099ff] px-4 py-2 rounded-sm transition-all shadow-sm"
        >
          <span className="text-gray-400 group-hover:text-[#0099ff] transition-colors">❮</span>
          <span className="text-[#333] dark:text-gray-200 group-hover:text-[#0099ff] font-bold text-[13px] uppercase tracking-wider">
            Back to Timeline
          </span>
        </button>

        <nav className="flex flex-wrap gap-2 text-[12px] font-bold uppercase tracking-wider">
          {(
            [
              { slug: 'about', label: 'About Us' },
              { slug: 'contact', label: 'Contact Us' },
              { slug: 'privacy-policy', label: 'Privacy Policy' },
              { slug: 'terms-of-use', label: 'Terms of Use' },
              { slug: 'disclaimer', label: 'Disclaimer & Credits' },
            ] as { slug: LegalPageSlug; label: string }[]
          ).map((item) => (
            <a
              key={item.slug}
              href={`/${item.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateLegal(item.slug);
              }}
              className={`px-3 py-1.5 rounded-sm border transition-colors ${
                page === item.slug
                  ? 'bg-[#0099ff] text-white border-[#0099ff]'
                  : 'bg-white dark:bg-[#161b22] text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:border-[#0099ff]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <article className="bg-white dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 rounded-sm shadow-sm p-6 md:p-10 space-y-6 text-gray-800 dark:text-gray-200 leading-relaxed">
        {page === 'about' && (
          <>
            <header className="border-b-4 border-[#0099ff] pb-4">
              <p className="text-[12px] font-black uppercase tracking-widest text-[#0099ff] mb-1">
                Who We Are
              </p>
              <h1 className="text-2xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white">
                About On This Day Archive
              </h1>
            </header>
            <p>
              On This Day Archive started with a simple goal: making historical timelines genuinely enjoyable to read without burying readers in dry textbook jargon. Each daily edition brings together world-changing events, everyday cultural moments, music releases, sports upsets, and the lives of people born or remembered on that date. New calendar editions are researched and published day by day as the archive expands throughout the year.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              How We Research &amp; Verify Dates
            </h2>
            <p>
              Calendar history can be tricky, especially when older Julian and Gregorian dates overlap or when a film premiere differs from its wider theatrical release. Before publishing an entry, our editorial desk cross-checks dates against museum archives, national libraries, official historical records, and established encyclopedias. When a reader points out a discrepancy with a solid primary source, we review and update the page directly.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Inside Each Daily Edition
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
              <li>Daily timelines covering major historical events, diplomacy, science, and civic milestones.</li>
              <li>Dedicated sections for Military History, Firsts, Film &amp; TV, Music, Sport, and Legal Cases.</li>
              <li>Biographies of notable historical figures, famous birthdays, and in-memoriam portraits.</li>
              <li>Curated historical quotes, records broken, and lesser-known stories tied to the exact day.</li>
            </ul>
          </>
        )}

        {page === 'contact' && (
          <>
            <header className="border-b-4 border-[#0099ff] pb-4">
              <p className="text-[12px] font-black uppercase tracking-widest text-[#0099ff] mb-1">
                Editorial Desk
              </p>
              <h1 className="text-2xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white">
                Contact On This Day Archive
              </h1>
            </header>
            <p>
              We welcome messages from readers, students, educators, and researchers to On This Day Archive. Whether you noticed a historical date that deserves a closer check, would like to suggest a notable event for a specific calendar day, or need to reach us about image credits or general site feedback, our editorial team reads every note sent to us.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Email Our Editorial Team
            </h2>
            <p>
              You can reach us directly at{' '}
              <a
                href="mailto:contact@onthisdayarchive.com"
                className="text-[#0099ff] font-bold hover:underline"
              >
                contact@onthisdayarchive.com
              </a>
              .
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Helpful Details for Date Corrections
            </h2>
            <p>
              If you are writing about a timeline correction or a missing milestone, please mention the calendar date (month and day), the title or year of the entry, and a link to a trusted historical archive, museum record, or reference publication so we can verify and update the page promptly.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              We typically review and reply to reader emails within one to two business days, Monday through Friday.
            </p>
          </>
        )}

        {page === 'privacy-policy' && (
          <>
            <header className="border-b-4 border-[#0099ff] pb-4">
              <p className="text-[12px] font-black uppercase tracking-widest text-[#0099ff] mb-1">
                Data &amp; Cookies
              </p>
              <h1 className="text-2xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white">
                Privacy Policy
              </h1>
            </header>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Last Updated: December 2026
            </p>
            <p>
              On This Day Archive respects visitor privacy and is committed to protecting personal information collected while browsing our historical archives.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Information We Collect
            </h2>
            <p>
              When you browse our website, standard server logs may temporarily record non-identifying technical details such as browser type, referring page, and date/time of visit to ensure site reliability and security. Local browser storage (such as theme preference and cached historical timelines) stays strictly on your device.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Advertising &amp; Third-Party Cookies
            </h2>
            <p>
              We may partner with third-party advertising networks, including Google AdSense, to display relevant advertisements. Third-party vendors use cookies to serve ads based on a visitor&apos;s prior visits to this website or other websites on the internet. Visitors may opt out of personalized advertising by visiting Google Ads Settings or aboutads.info.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              External Links &amp; Media Attribution
            </h2>
            <p>
              Pages may contain historical images or external reference links governed by the privacy policies of their respective hosting institutions. If you have questions regarding this policy, please contact us via our Contact page.
            </p>
          </>
        )}

        {page === 'terms-of-use' && (
          <>
            <header className="border-b-4 border-[#0099ff] pb-4">
              <p className="text-[12px] font-black uppercase tracking-widest text-[#0099ff] mb-1">
                Site Guidelines
              </p>
              <h1 className="text-2xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white">
                Terms of Use
              </h1>
            </header>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Last Updated: December 2026
            </p>
            <p>
              By accessing and using On This Day Archive, you agree to comply with these Terms of Use and all applicable laws governing educational and informational web resources.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Educational &amp; Informational Purpose
            </h2>
            <p>
              All timelines, summaries, biographical notes, and historical articles are provided for educational and general reference purposes. While we strive for strict chronological accuracy, readers conducting formal academic research should verify primary archival sources.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Intellectual Property &amp; Fair Use
            </h2>
            <p>
              Original editorial compilations, site design, and curated summaries remain the property of On This Day Archive. Historical photographs displayed on the site remain subject to their respective public domain or Wikimedia Commons open licenses. Automated scraping or bulk redistribution of site content without prior written permission is prohibited.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Changes to These Terms
            </h2>
            <p>
              We reserve the right to update these Terms of Use periodically to reflect editorial improvements or regulatory requirements. Continued use of the website constitutes acceptance of the current terms.
            </p>
          </>
        )}

        {page === 'disclaimer' && (
          <>
            <header className="border-b-4 border-[#0099ff] pb-4">
              <p className="text-[12px] font-black uppercase tracking-widest text-[#0099ff] mb-1">
                Media Licensing &amp; Copyright
              </p>
              <h1 className="text-2xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white">
                Disclaimer &amp; Image Credits
              </h1>
            </header>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Last Updated: December 2026
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Image Sources &amp; Open Licenses
            </h2>
            <p>
              Historical and biographical images are sourced from Wikimedia Commons and used under Public Domain or Creative Commons (CC BY / CC BY-SA) licenses. Archival paintings, historical documents, and vintage photographs whose copyright terms have expired are presented in the Public Domain for educational and historical documentation.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Educational Reference Disclaimer
            </h2>
            <p>
              All historical timelines, summaries, and biographical entries published on On This Day Archive are compiled strictly for informational and educational reference. While our editorial team verifies historical dates and primary records carefully, no content should be treated as formal legal, financial, or academic certification.
            </p>
            <h2 className="text-xl font-black text-gray-900 dark:text-white pt-2">
              Attribution Updates &amp; Copyright Removal Requests
            </h2>
            <p>
              We fully respect the intellectual property rights of photographers, museums, archives, and content creators. If you own the rights to any image featured on On This Day Archive and wish to request updated photographer attribution, a direct license link, or immediate removal, please send a notice via our{' '}
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateLegal('contact');
                }}
                className="text-[#0099ff] font-bold hover:underline"
              >
                Contact Us
              </a>{' '}
              page or email{' '}
              <a
                href="mailto:contact@onthisdayarchive.com"
                className="text-[#0099ff] font-bold hover:underline"
              >
                contact@onthisdayarchive.com
              </a>
              , and our editorial desk will address the request promptly.
            </p>
          </>
        )}
      </article>
    </div>
  );
};

export default LegalPages;
