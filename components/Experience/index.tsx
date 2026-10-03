import React from "react";
import Timeline from "../ui/timeline";

const experienceData = [
  {
    title: "Independent",
    date: "Jan 2026 - Present",
    subtitle: "Independent Software Developer",
    content: (
      <div className="space-y-6 text-gray-700 dark:text-gray-300 text-sm">
        <div>
          <h4 className="font-semibold text-base text-black dark:text-white mb-2 flex flex-wrap items-center gap-2">
            <span>Carvix – Fuel Tracking Mobile Application</span>
            <span className="text-xs font-normal text-neutral-500">
              (<a href="https://carvix.app" target="_blank" rel="noopener noreferrer" className="underline hover:text-black dark:hover:text-white">carvix.app</a> · <a href="https://apps.apple.com/tr/app/carvix/id6759937595?l=tr" target="_blank" rel="noopener noreferrer" className="underline hover:text-black dark:hover:text-white">App Store</a>)
            </span>
          </h4>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Engineered an end-to-end mobile application from concept to launch using React Native and Supabase, enabling users to log and monitor fuel expenditures either via camera receipt scanning (AI/OCR) or manual input; released on the App Store in May 2026.
            </li>
            <li>
              Architected a real-time dashboard displaying spending trends, average consumption, and profit/loss metrics. Integrated AI for receipt parsing and user feedback, Google Maps for real-time nearby station fuel pricing, and RevenueCat for in-app subscription lifecycle management.
            </li>
            <li>
              Achieved a 4.8/5 App Store rating (16 ratings), onboarding ~400 registered users with 150–200 monthly active users (MAU).
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-base text-black dark:text-white mb-2">
            Freelance Web Projects
          </h4>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Co-developed two tourist transfer booking web platforms for an Antalya-based tourism company, enabling visitors to choose vehicles, view routes, calculate transparent pricing, and schedule trips. Headed client communications and project management while actively contributing to frontend development.
            </li>
            <li>
              Configured and launched an e-commerce platform (<a href="https://carsimavm.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-black dark:hover:text-white">carsimavm.com</a>) from scratch on Ikas infrastructure and managed its operational setup.
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-base text-black dark:text-white mb-2 flex items-center gap-2">
            <span>Content Creation & Algorithmic Problem Solving</span>
          </h4>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Created software engineering and AI content on Instagram (<a href="https://www.instagram.com/buildwithmami/" target="_blank" rel="noopener noreferrer" className="underline hover:text-black dark:hover:text-white">@buildwithmami</a>) detailing the development journey of Carvix, growing a community of 12K+ followers and generating over 2 million video views (700K+ on the Carvix build series).
            </li>
            <li>
              Sharpened algorithmic problem-solving by completing coding problems across LeetCode, HackerRank, and Codewars, publishing curated solutions on an open-source web platform (<a href="https://algorithm-with-mami.vercel.app" target="_blank" rel="noopener noreferrer" className="underline hover:text-black dark:hover:text-white">algorithm-with-mami</a>).
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "RevenueCat"].map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Ayasofyazılım",
    date: "Jan 2025 - Dec 2025",
    subtitle: "Frontend Developer (Kocaeli, Bilişim Vadisi)",
    content: (
      <div className="space-y-6 text-gray-700 dark:text-gray-300 text-sm">
        <div>
          <h4 className="font-semibold text-base text-black dark:text-white mb-2">
            UpWithCrowd – Equity Crowdfunding Platform
          </h4>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Built the frontend of an equity crowdfunding platform from scratch within the team's monorepo architecture, collaborating closely with backend engineers and mastering the regulatory workflows of the crowdfunding sector.
            </li>
            <li>
              Deepened production expertise in Next.js and React while establishing reusable UI component architectures.
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-base text-black dark:text-white mb-2 flex flex-wrap items-center gap-2">
            <span>Unirefund – Global Tax-Free Shopping Platform</span>
            <span className="text-xs font-normal text-neutral-500">
              (<a href="https://unirefund.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-black dark:hover:text-white">unirefund.com</a>)
            </span>
          </h4>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Co-developed the React Native POS application used by retail merchants to generate tax-free invoices; integrated automated data fetching, OCR camera receipt scanning, and NFC ID/passport reading.
            </li>
            <li>
              Conducted intensive performance optimizations on resource-constrained POS hardware: reduced app startup time from 5–10s to 1–2s, and cut custom numpad input response time from 1.5–2s down to ~0.3s (e.g. migrating from TouchableOpacity to Pressable and fine-tuning render cycles).
            </li>
            <li>
              Developed major modules of the Next.js web application allowing travelers to access and manage tax-free refund claims via passport or ID verification.
            </li>
            <li>
              Engineered a rigorous 4-step identity verification flow to prevent fraud: MRZ ID/passport OCR scanning, NFC chip data extraction, FaceMatch between camera feed and document photograph, and interactive liveness checks (head turn and proximity prompts) to thwart photo-to-camera spoofing attempts.
            </li>
            <li>
              Created the official <a href="https://unirefund.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-black dark:hover:text-white">Unirefund landing page</a> with Next.js and Strapi CMS, and contributed to the platform's mobile client.
            </li>
            <li>
              Authored foundational UI integration tests for form-intensive screens using Playwright.
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {[
            "React",
            "Next.js",
            "TypeScript",
            "React Native",
            "Expo",
            "Strapi",
            "Playwright",
            "TensorFlow",
            "AWS",
          ].map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Büyük Anadolu Hospitals",
    date: "Sep 2024 - Nov 2024",
    subtitle: "Software Developer (Kocaeli)",
    content: (
      <div className="space-y-4 text-gray-700 dark:text-gray-300 text-sm">
        <ul className="list-disc list-inside space-y-2">
          <li>
            Established agile collaboration routines for a 3-member engineering team by instituting daily standups and structuring communication and project management workflows.
          </li>
          <li>
            Engineered web portals and operational pages using Next.js and React to meet the internal operational needs of hospital medical and administrative staff.
          </li>
          <li>
            Participated in business reporting initiatives with Power BI, gaining foundational data analysis, data modeling, and reporting experience.
          </li>
        </ul>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {["Next.js", "React", "Power BI"].map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Architecht",
    date: "Dec 2023 - Jun 2024",
    subtitle: "Software Developer Intern (Part-Time) (Konya)",
    content: (
      <div className="space-y-4 text-gray-700 dark:text-gray-300 text-sm">
        <ul className="list-disc list-inside space-y-2">
          <li>
            Analyzed the core BOA banking platform in the participation banking sector and developed orientation projects leveraging C#/.NET, TypeScript, React, and MSSQL.
          </li>
          <li>
            Actively participated in Scrum team ceremonies including sprint planning and daily standups, gaining hands-on experience in enterprise Agile practices.
          </li>
        </ul>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {["C#", ".NET", "TypeScript", "React", "MSSQL", "Agile / Scrum"].map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
  },
];

const ExperienceTimeline: React.FC = () => {
  return (
    <section
      id="experience"
      className="w-full mt-12 p-4 md:p-8 bg-white dark:bg-black"
    >
      <Timeline data={experienceData} />
    </section>
  );
};

export default ExperienceTimeline;
