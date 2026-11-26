
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  const canonicalUrl = `/work/${slug}`;

  return {
    title: `${project.title} | Priyanka Fatarpekar`,
    description: project.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${project.title} | Priyanka Fatarpekar`,
      description: project.description,
      url: canonicalUrl,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const isSkylineProject = project.slug === "skyline-properties";
  const isLeadGenerationProject =
    project.slug === "skyline-lead-generation";
  const isGlowTheoryProject = project.slug === "glow-theory";


  const glowTheoryCanvaLinks: Record<string, string> = {
  "Brand Identity": "https://canva.link/tf328n366qy9irz",
  "Instagram Feed Posts": "https://canva.link/fn6qdu2ea3ktq83",
  "Instagram Stories": "https://canva.link/tenize0leizvggd",
  "Promotional Ads": "https://canva.link/o63rxdy3c35h5y3",
  "Email Marketing": "https://canva.link/h7etuqzoyqpcbjd",
};

  const seoScreenshots = [
    {
      title: "Google Search Console – Sitemap",
      src: "/Assets/seo/search-console-sitemap.png",
      alt: "Google Search Console sitemap report showing successful sitemap submission",
      caption:
        "Sitemap report showing successful submission and discovered URLs for the personal marketing portfolio website.",
    },
    {
      title: "Google Search Console – URL Inspection",
      src: "/Assets/seo/search-console-url-inspection.png",
      alt: "Google Search Console URL inspection report",
      caption:
        "URL Inspection used to check the personal portfolio website's indexing status and live URL availability.",
    },
    {
      title: "Google Analytics 4 – Realtime",
      src: "/Assets/seo/ga4-realtime.png",
      alt: "Google Analytics 4 Realtime overview showing initial website activity",
      caption:
        "Realtime Overview showing initial active users, page views and recorded events during testing.",
    },
    {
      title: "Google Analytics 4 – Pages and Screens",
      src: "/Assets/seo/ga4-pages-and-screens.png",
      alt: "Google Analytics 4 Pages and Screens report",
      caption:
        "Pages and Screens report used to examine page-level activity. The captured report shows no data for its selected date range.",
    },
    {
      title: "PageSpeed Insights – Mobile",
      src: "/Assets/seo/pagespeed-mobile.png",
      alt: "Google PageSpeed Insights mobile assessment",
      caption:
        "Mobile assessment of the personal portfolio website covering performance, accessibility, best practices and SEO.",
    },
    {
      title: "PageSpeed Insights – Desktop",
      src: "/Assets/seo/pagespeed-desktop.png",
      alt: "Google PageSpeed Insights desktop assessment",
      caption:
        "Desktop assessment of the personal portfolio website covering performance, accessibility, best practices and SEO.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f7f3]">
      <div className="container-width py-10">
        <Link
          href="/#work"
          className="text-sm font-medium text-[#666660] hover:text-[#1f5c4a]"
        >
          ← Back to work
        </Link>

        {/* HERO SECTION */}
        <div className="py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
            {project.number} · {project.category}
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
            {project.title}
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#686862]">
            {project.description}
          </p>

          {isSkylineProject && (
            <Link
              href="/skyline-properties"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#1f5c4a] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#174536]"
            >
              View Website
              <span>↗</span>
            </Link>
          )}

          {project.cover && (
            <div
              className={`relative mt-14 aspect-[16/8] overflow-hidden rounded-[32px] ${project.color}`}
            >
              <Image
                src={project.cover}
                alt={`${project.title} project cover`}
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 sm:bottom-14 sm:left-14 sm:right-14">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white/90">
                  Case Study
                </span>

                <p className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                  {isSkylineProject
                    ? "Creating a stronger digital presence for real estate."
                    : isLeadGenerationProject
                      ? "Building a targeted property lead generation campaign."
                      : isGlowTheoryProject
                        ? "Creating a cohesive skincare brand experience."
                        : "Marketing strategy, execution and learning."}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* PROJECT 02 - SKYLINE PROPERTIES WEBSITE & SEO */}
        {isSkylineProject ? (
          <>
            {/* 01 - PROJECT OVERVIEW */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  01 · Overview
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Project Objective
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  Skyline Properties is a self-initiated website and
                  digital marketing concept for a fictional Dubai real
                  estate brand. The objective was to create a clear,
                  responsive website experience and explore how SEO,
                  relevant content and digital marketing principles
                  can help a property brand improve its online presence.
                </p>

                <div className="mt-10 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-6">
                    <p className="text-sm text-[#777770]">Industry</p>
                    <p className="mt-2 font-semibold">Real Estate</p>
                  </div>

                  <div className="rounded-2xl bg-white p-6">
                    <p className="text-sm text-[#777770]">
                      Website Platform
                    </p>
                    <p className="mt-2 font-semibold">
                      Next.js & Tailwind CSS
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 02 - WEBSITE & SEO STRATEGY */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  02 · Website & SEO Strategy
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Building a search-friendly property website
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  Planned the website structure and content around
                  relevant real estate search topics, with the aim of
                  making property information easy to explore and
                  understand.
                </p>

                <div className="mt-10 space-y-6">
                  {[
                    {
                      title: "Keyword Research",
                      description:
                        "Identified relevant search phrases around Dubai properties, apartments, villas and luxury real estate to guide the website's content direction.",
                    },
                    {
                      title: "On-Page SEO",
                      description:
                        "Worked on page titles, meta descriptions, headings and relevant page content to make each page's topic clearer.",
                    },
                    {
                      title: "Website Structure",
                      description:
                        "Organized website sections and page content to create a clear browsing experience for visitors exploring property options.",
                    },
                    {
                      title: "Content Strategy",
                      description:
                        "Planned content around property types, locations and real estate topics relevant to the intended audience.",
                    },
                    {
                      title: "Responsive Website Design",
                      description:
                        "Built a responsive website experience designed to work across desktop and mobile screen sizes.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="border-b border-black/10 pb-6"
                    >
                      <h3 className="text-lg font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-[#686862]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 03 - TECHNICAL SEO IMPLEMENTATION */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  03 · Technical SEO
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Applying technical SEO in practice
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  Alongside the Skyline website concept, I implemented
                  technical SEO elements on my personal marketing
                  portfolio website. This provided practical
                  experience configuring search engine discovery,
                  website metadata and analytics tools.
                </p>

                <div className="mt-10 space-y-6">
                  {[
                    {
                      title: "SEO Metadata",
                      description:
                        "Configured page titles, meta descriptions and relevant keywords to describe website content.",
                    },
                    {
                      title: "Canonical URLs",
                      description:
                        "Implemented canonical URLs to identify the preferred version of website pages.",
                    },
                    {
                      title: "XML Sitemap",
                      description:
                        "Created and configured sitemap.xml to provide search engines with the website's important URLs.",
                    },
                    {
                      title: "Robots.txt",
                      description:
                        "Configured robots.txt to communicate crawling instructions to search engine crawlers.",
                    },
                    {
                      title: "Open Graph & Social Metadata",
                      description:
                        "Added Open Graph and Twitter metadata to improve how website pages are presented when shared.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="border-b border-black/10 pb-6"
                    >
                      <h3 className="text-lg font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-[#686862]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl bg-[#e8eee9] p-6">
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#1f5c4a]">
                    Implementation website
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#595952]">
                    The technical SEO and analytics screenshots in
                    the following sections are from my personal
                    marketing portfolio website, not the Skyline
                    Properties concept.
                  </p>

                  <a
                    href="https://marketing-portfolio-gamma-six.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1f5c4a] hover:underline"
                  >
                    Visit personal portfolio website ↗
                  </a>
                </div>
              </div>
            </section>

            {/* 04 - GOOGLE SEARCH CONSOLE */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  04 · Search Console
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Google Search Console Integration
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  Connected my personal portfolio website to Google
                  Search Console to monitor search engine discovery,
                  sitemap processing and URL indexing.
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {[
                    "Website ownership verified",
                    "XML sitemap submitted successfully",
                    "Three URLs discovered in sitemap",
                    "URL inspection and live testing performed",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex gap-3 rounded-2xl bg-white p-5"
                    >
                      <span className="text-[#1f5c4a]">✓</span>
                      <p className="text-sm leading-6 text-[#595952]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl bg-[#e8eee9] p-6">
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#1f5c4a]">
                    Sitemap status
                  </p>

                  <p className="mt-3 text-3xl font-semibold">
                    Success
                  </p>

                  <p className="mt-2 text-sm text-[#595952]">
                    3 discovered pages in the submitted sitemap.
                  </p>
                </div>

                <p className="mt-5 text-sm leading-6 text-[#777770]">
                  Sitemap discovery and successful processing do
                  not necessarily mean every URL has been indexed
                  by Google.
                </p>

                <div className="mt-10 space-y-8">
                  {seoScreenshots.slice(0, 2).map((screenshot) => (
                    <figure
                      key={screenshot.src}
                      className="overflow-hidden rounded-2xl border border-black/10 bg-white p-3 sm:p-5"
                    >
                      <h3 className="mb-4 px-2 text-lg font-semibold">
                        {screenshot.title}
                      </h3>

                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#f5f5f5]">
                        <Image
                          src={screenshot.src}
                          alt={screenshot.alt}
                          fill
                          sizes="(min-width: 768px) 768px, 100vw"
                          className="object-contain"
                        />
                      </div>

                      <figcaption className="px-2 pt-4 text-sm leading-6 text-[#777770]">
                        {screenshot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>

            {/* 05 - GOOGLE ANALYTICS */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  05 · Website Analytics
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Google Analytics 4 Integration
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  Integrated Google Analytics 4 into my personal
                  Next.js portfolio website to collect website
                  activity data and understand how visitors interact
                  with different pages.
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      title: "GA4 Property",
                      description:
                        "Created a Google Analytics property and website data stream.",
                    },
                    {
                      title: "Measurement ID",
                      description:
                        "Configured the GA4 measurement ID in the Next.js root layout.",
                    },
                    {
                      title: "Realtime Tracking",
                      description:
                        "Tested the integration using the Realtime overview report.",
                    },
                    {
                      title: "Enhanced Measurement",
                      description:
                        "Enabled automatic measurement for supported website interactions.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white p-6"
                    >
                      <h3 className="font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#686862]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl bg-[#e8eee9] p-6">
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#1f5c4a]">
                    Initial Realtime Test
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-3xl font-semibold">1</p>
                      <p className="mt-1 text-sm text-[#595952]">
                        Active user
                      </p>
                    </div>

                    <div>
                      <p className="text-3xl font-semibold">2</p>
                      <p className="mt-1 text-sm text-[#595952]">
                        Page views
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-xs leading-5 text-[#777770]">
                    Figures recorded during initial testing and may
                    represent the developer's own visit. These are
                    not organic traffic or long-term audience
                    statistics.
                  </p>
                </div>

                <div className="mt-10 space-y-8">
                  {seoScreenshots.slice(2, 4).map((screenshot) => (
                    <figure
                      key={screenshot.src}
                      className="overflow-hidden rounded-2xl border border-black/10 bg-white p-3 sm:p-5"
                    >
                      <h3 className="mb-4 px-2 text-lg font-semibold">
                        {screenshot.title}
                      </h3>

                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#f5f5f5]">
                        <Image
                          src={screenshot.src}
                          alt={screenshot.alt}
                          fill
                          sizes="(min-width: 768px) 768px, 100vw"
                          className="object-contain"
                        />
                      </div>

                      <figcaption className="px-2 pt-4 text-sm leading-6 text-[#777770]">
                        {screenshot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>

            {/* 06 - PAGESPEED INSIGHTS */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  06 · Website Performance
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Google PageSpeed Insights
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  Evaluated my personal portfolio website using
                  Google PageSpeed Insights to assess performance,
                  accessibility, SEO and best practices across
                  desktop and mobile devices.
                </p>

                <div className="mt-10 space-y-8">
                  {seoScreenshots.slice(4).map((screenshot) => (
                    <figure
                      key={screenshot.src}
                      className="overflow-hidden rounded-2xl border border-black/10 bg-white p-3 sm:p-5"
                    >
                      <h3 className="mb-4 px-2 text-lg font-semibold">
                        {screenshot.title}
                      </h3>

                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#f5f5f5]">
                        <Image
                          src={screenshot.src}
                          alt={screenshot.alt}
                          fill
                          sizes="(min-width: 768px) 768px, 100vw"
                          className="object-contain"
                        />
                      </div>

                      <figcaption className="px-2 pt-4 text-sm leading-6 text-[#777770]">
                        {screenshot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl bg-[#e8eee9] p-6">
                  <p className="font-semibold text-[#1f5c4a]">
                    Performance assessment
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#595952]">
                    The reports provide a baseline for evaluating
                    website performance and technical quality.
                    Results can vary between tests, devices and
                    testing conditions.
                  </p>
                </div>
              </div>
            </section>

            {/* 07 - TOOLS */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  07 · Tools & Technologies
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Tools used across the work
                </h2>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    "Next.js",
                    "React",
                    "Tailwind CSS",
                    "Google Search Console",
                    "Google Analytics 4",
                    "Google PageSpeed Insights",
                    "Vercel",
                    "Technical SEO",
                  ].map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm text-[#595952]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 08 - KEY LEARNINGS */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  08 · Key Learnings
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  What I learned
                </h2>

                <ul className="mt-7 space-y-4 text-base leading-7 text-[#686862]">
                  <li>
                    • Keyword research helps align website content
                    with relevant search intent.
                  </li>
                  <li>
                    • On-page SEO helps search engines understand
                    individual pages and their topics.
                  </li>
                  <li>
                    • Sitemaps and canonical URLs help communicate
                    website structure and preferred URLs.
                  </li>
                  <li>
                    • Google Search Console helps monitor search
                    visibility and indexing.
                  </li>
                  <li>
                    • Google Analytics 4 provides insights into
                    website activity and visitor engagement.
                  </li>
                  <li>
                    • PageSpeed Insights helps assess website
                    performance and technical quality.
                  </li>
                  <li>
                    • Data should be monitored over time before
                    drawing conclusions about marketing performance.
                  </li>
                </ul>
              </div>
            </section>
          </>
        ) : isLeadGenerationProject ? (
          <>
            {/* 01 - CAMPAIGN OVERVIEW */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  01 · Campaign Overview
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Dubai Real Estate Lead Generation Campaign
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  This self-initiated digital marketing project explores
                  how a real estate brand can attract potential property
                  buyers through paid advertising concepts, targeted
                  messaging, landing page design and lead generation
                  strategies.
                </p>

                <div className="mt-10 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-6">
                    <p className="text-sm text-[#777770]">Industry</p>
                    <p className="mt-2 font-semibold">Dubai Real Estate</p>
                  </div>

                  <div className="rounded-2xl bg-white p-6">
                    <p className="text-sm text-[#777770]">Campaign Type</p>
                    <p className="mt-2 font-semibold">Lead Generation</p>
                  </div>

                  <div className="rounded-2xl bg-white p-6">
                    <p className="text-sm text-[#777770]">Primary Platforms</p>
                    <p className="mt-2 font-semibold">Google Ads & Meta Ads</p>
                  </div>

                  <div className="rounded-2xl bg-white p-6">
                    <p className="text-sm text-[#777770]">Creative Tool</p>
                    <p className="mt-2 font-semibold">Canva</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 02 - CAMPAIGN OBJECTIVES */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  02 · Objectives
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  What the campaign aims to achieve
                </h2>

                <div className="mt-8 space-y-5">
                  {[
                    "Attract potential buyers interested in Dubai residential properties.",
                    "Promote luxury apartments, family villas and premium penthouses.",
                    "Reach relevant audiences through search and social advertising strategies.",
                    "Encourage visitors to submit property enquiries through a dedicated landing page.",
                    "Create consistent advertising messages and visual branding.",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex gap-4 border-b border-black/10 pb-5"
                    >
                      <span className="font-semibold text-[#1f5c4a]">✓</span>
                      <p className="text-sm leading-7 text-[#686862]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 03 - TARGET AUDIENCE */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  03 · Target Audience
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Reaching potential property buyers
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  The campaign is designed around people exploring
                  residential property opportunities in Dubai.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {[
                    {
                      title: "First-Time Buyers",
                      description:
                        "People researching apartments and residential property options.",
                    },
                    {
                      title: "Families",
                      description:
                        "Buyers interested in spacious villas and family-friendly communities.",
                    },
                    {
                      title: "Investors",
                      description:
                        "Individuals exploring Dubai real estate investment opportunities.",
                    },
                    {
                      title: "Luxury Property Buyers",
                      description:
                        "People interested in premium apartments and penthouses.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white p-6"
                    >
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#686862]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 04 - GOOGLE ADS */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  04 · Google Ads Strategy
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Search advertising strategy
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  Planned a search advertising approach focused on
                  property-related search intent and users actively
                  exploring real estate opportunities in Dubai.
                </p>

                <div className="mt-8 space-y-6">
                  {[
                    {
                      title: "Keyword Planning",
                      description:
                        "Identified relevant property search themes around Dubai apartments, luxury villas and residential properties.",
                    },
                    {
                      title: "Ad Group Structure",
                      description:
                        "Organised campaign themes around different property categories and locations.",
                    },
                    {
                      title: "Ad Copy",
                      description:
                        "Developed messaging focused on property benefits, location and enquiry-driven calls to action.",
                    },
                    {
                      title: "Conversion Objective",
                      description:
                        "Planned the campaign around enquiries submitted through the property landing page.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="border-b border-black/10 pb-6"
                    >
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[#686862]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 05 - META ADS */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  05 · Meta Ads Strategy
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Instagram advertising creatives
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  Developed Instagram advertising concepts to showcase
                  different property categories through premium imagery,
                  location-specific messaging and clear calls to action.
                </p>

                <div className="mt-8 rounded-2xl bg-white p-6">
                  <h3 className="font-semibold">Creative formats</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[#686862]">
                    <li>• Three Instagram Feed Ads.</li>
                    <li>• One Instagram Story Ad.</li>
                    <li>• Location-specific property messaging.</li>
                    <li>• Consistent Skyline Properties branding.</li>
                    <li>• Enquiry-focused calls to action.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 06 - LANDING PAGE */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  06 · Landing Page & Lead Generation
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Turning property interest into enquiries
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  Planned a dedicated landing page experience to
                  communicate the property offering and guide interested
                  visitors towards submitting an enquiry.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {[
                    {
                      title: "Property Messaging",
                      description:
                        "Clear information and messaging designed around the intended property audience.",
                    },
                    {
                      title: "Lead Form",
                      description:
                        "An enquiry form designed to collect information from interested visitors.",
                    },
                    {
                      title: "Call to Action",
                      description:
                        "Prominent enquiry prompts to guide visitors towards the next step.",
                    },
                    {
                      title: "Thank-You Experience",
                      description:
                        "A confirmation page concept following successful form submission.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white p-6"
                    >
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#686862]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 07 - CREATIVE DEVELOPMENT */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  07 · Creative Development
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Designing property advertisements
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  Created four Instagram advertising creatives in Canva,
                  covering three property promotions and one vertical
                  story placement.
                </p>

                <div className="mt-8 space-y-5">
                  {[
                    "Dubai Marina – Luxury waterfront apartments.",
                    "Dubai Hills Estate – Spacious family villas.",
                    "Downtown Dubai – Premium penthouse living.",
                    "Dubai Marina – Vertical Instagram Story Ad.",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl bg-white p-5"
                    >
                      <p className="text-sm font-medium text-[#595952]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 08 - TOOLS */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  08 · Tools & Skills
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Tools used across the project
                </h2>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    "Google Ads",
                    "Meta Ads Strategy",
                    "Canva",
                    "Next.js",
                    "Landing Page Design",
                    "Lead Generation",
                    "Audience Research",
                    "Keyword Research",
                    "Campaign Planning",
                  ].map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm text-[#595952]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 09 - CAMPAIGN DOCUMENTATION */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  09 · Documentation
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Campaign documentation
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  The project documentation outlines the campaign
                  objective, audience, advertising strategy, lead
                  generation approach and creative development.
                </p>

                <a
                  href="https://docs.google.com/document/d/1K_sRZUNkr7MaJl22_WcZwr2mGE7xdYEBwGloHAHdBho/edit?tab=t.0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#1f5c4a] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#174536]"
                >
                  View Campaign Documentation ↗
                </a>
              </div>
            </section>

            {/* 10 - CANVA LINKS */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                  10 · Canva Designs
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold">
                  Explore the advertising creatives
                </h2>

                <p className="mt-5 text-base leading-7 text-[#686862]">
                  View the original Canva designs for the Instagram
                  Feed Ads and Instagram Story Ad.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                  <a
                    href="https://canva.link/wu2vjk9v1xrnpsv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-[#1f5c4a] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#174536]"
                  >
                    View Instagram Feed Ads ↗
                  </a>

                  <a
                    href="https://canva.link/2lu7zhwlv449ama"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 rounded-full border border-black/15 px-7 py-4 text-sm font-semibold text-[#1f5c4a] transition hover:bg-white"
                  >
                    View Instagram Story Ad ↗
                  </a>
                </div>
              </div>
            </section>

            {/* CAMPAIGN NOTE */}
            <section className="border-t border-black/10 py-12">
              <div className="rounded-2xl bg-[#e8eee9] p-7 sm:p-9">
                <h2 className="text-lg font-semibold text-[#1f5c4a]">
                  Project Note
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-[#595952]">
                  This is a self-initiated simulated marketing campaign
                  developed for portfolio demonstration. The advertising
                  strategies and creatives are conceptual deliverables.
                  No live advertising results, actual leads or campaign
                  performance figures are being claimed.
                </p>
              </div>
            </section>
          </>
        ) : isGlowTheoryProject ? (
          <>
            {/* 01 - PROJECT OVERVIEW */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
                  01 · Project Overview
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold text-[#603C45]">
                  Building a skincare brand identity
                </h2>

                <p className="mt-5 text-base leading-7 text-[#76545B]">
                  Glow Theory is a self-initiated digital marketing
                  concept for a fictional UAE skincare brand. The
                  project explores how brand identity, social media
                  content, promotional advertising and email marketing
                  can work together to create a consistent digital
                  brand experience.
                </p>

                <div className="mt-10 grid gap-5 sm:grid-cols-2">
                  {[
                    { label: "Industry", value: "Skincare & Beauty" },
                    { label: "Target Market", value: "UAE" },
                    { label: "Target Audience", value: "Women aged 20–35" },
                    { label: "Brand Personality", value: "Modern & Minimal" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-white p-6"
                    >
                      <p className="text-sm text-[#987780]">
                        {item.label}
                      </p>
                      <p className="mt-2 font-semibold text-[#603C45]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 02 - BRAND IDENTITY */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
                  02 · Brand Identity
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold text-[#603C45]">
                  Your Skin. Your Glow. Your Theory.
                </h2>

                <p className="mt-5 text-base leading-7 text-[#76545B]">
                  Developed a visual identity for Glow Theory with a
                  soft, elegant and minimal aesthetic. The branding
                  uses a coordinated colour palette and product
                  presentation to create a consistent skincare
                  identity.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    { name: "Blush Pink", color: "#F7E6E9" },
                    { name: "Dusty Rose", color: "#EBCBD2" },
                    { name: "Warm Beige", color: "#E8DCCF" },
                    { name: "Soft Cream", color: "#FFF9F5" },
                    { name: "Muted Rose", color: "#B9828E" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4"
                    >
                      <span
                        className="h-7 w-7 rounded-full border border-black/10"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-[#76545B]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl bg-white p-6">
                  <h3 className="font-semibold text-[#603C45]">
                    Product Concepts
                  </h3>

                  <div className="mt-5 space-y-4">
                    {[
                      { name: "Glow Boost Serum", price: "AED 89" },
                      { name: "Dew Drop Moisturizer", price: "AED 75" },
                      { name: "Pure Balance Cleanser", price: "AED 59" },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between border-b border-[#F1E2E5] pb-4 last:border-0 last:pb-0"
                      >
                        <p className="text-sm text-[#76545B]">
                          {item.name}
                        </p>
                        <p className="text-sm font-semibold text-[#603C45]">
                          {item.price}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 03 - SOCIAL MEDIA CONTENT */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
                  03 · Social Media Content
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold text-[#603C45]">
                  Creating a consistent Instagram presence
                </h2>

                <p className="mt-5 text-base leading-7 text-[#76545B]">
                  Designed a collection of Instagram feed posts and
                  stories to introduce the brand, highlight its
                  skincare products and communicate promotional
                  messages through consistent visual content.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {[
                    {
                      title: "Instagram Feed Posts",
                      description:
                        "Four portrait-format posts covering product highlights and brand awareness.",
                    },
                    {
                      title: "Instagram Stories",
                      description:
                        "Three vertical story designs for brand introduction, product spotlight and a promotional offer.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white p-6"
                    >
                      <h3 className="font-semibold text-[#603C45]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 04 - PROMOTIONAL ADS */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
                  04 · Promotional Advertising
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold text-[#603C45]">
                  Designing product-focused promotions
                </h2>

                <p className="mt-5 text-base leading-7 text-[#76545B]">
                  Created promotional advertising concepts for two
                  skincare products, using product-focused visuals,
                  offer messaging and clear calls to action.
                </p>

                <div className="mt-8 rounded-2xl bg-white p-6">
                  <h3 className="font-semibold text-[#603C45]">
                    Promotional Concepts
                  </h3>

                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[#76545B]">
                    <li>• Glow Boost Serum promotional ad.</li>
                    <li>• Dew Drop Moisturizer promotional ad.</li>
                    <li>• Conceptual GLOW15 discount offer.</li>
                    <li>• Consistent product branding and visual messaging.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 05 - EMAIL MARKETING */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
                  05 · Email Marketing
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold text-[#603C45]">
                  Building customer communication through email
                </h2>

                <p className="mt-5 text-base leading-7 text-[#76545B]">
                  Designed two email marketing concepts to demonstrate
                  how a skincare brand can welcome new subscribers
                  and introduce product promotions through branded
                  email communication.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {[
                    {
                      title: "Welcome Email",
                      description:
                        "An introductory email concept to welcome subscribers and introduce the Glow Theory brand.",
                    },
                    {
                      title: "Product Launch Email",
                      description:
                        "A promotional email concept highlighting skincare products and encouraging product discovery.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white p-6"
                    >
                      <h3 className="font-semibold text-[#603C45]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 06 - TOOLS */}
            <section className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
                  06 · Tools & Skills
                </p>
              </div>

              <div className="max-w-3xl">
                <h2 className="text-3xl font-semibold text-[#603C45]">
                  Tools used across the project
                </h2>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    "Canva",
                    "Brand Identity",
                    "Instagram Content",
                    "Social Media Marketing",
                    "Promotional Advertising",
                    "Email Marketing",
                    "Content Creation",
                    "Visual Design",
                  ].map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[#EBCBD2] bg-white px-5 py-3 text-sm text-[#76545B]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </section>


            
            {/* 07 - CONTENT CALENDAR */}
            <section className="border-t border-black/10 py-16">
              <div className="grid gap-14 md:grid-cols-[0.5fr_1.5fr]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
                    07 · Content Strategy
                  </p>
                </div>

                <div className="max-w-3xl">
                  <h2 className="text-3xl font-semibold text-[#603C45]">
                    7-Day Instagram Content Calendar
                  </h2>

                  <p className="mt-5 text-base leading-7 text-[#76545B]">
                    Developed a one-week content plan to introduce
                    Glow Theory, highlight its skincare products,
                    encourage audience interaction and support
                    promotional activities. Each content piece has
                    a defined objective, caption and call to action.
                  </p>

                  <div className="mt-10 space-y-6">
                    {project.contentCalendar?.map((item) => (
                      <article
                        key={item.day}
                        className="rounded-2xl border border-[#EBCBD2] bg-white p-6 sm:p-8"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="rounded-full bg-[#F7E6E9] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#76545B]">
                            {item.day}
                          </span>

                          <span className="text-xs font-medium text-[#987780]">
                            {item.contentType}
                          </span>
                        </div>

                        <h3 className="mt-5 text-xl font-semibold text-[#603C45]">
                          {item.topic}
                        </h3>

                        <div className="mt-5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#B9828E]">
                            Objective
                          </p>
                          <p className="mt-2 text-sm leading-7 text-[#76545B]">
                            {item.objective}
                          </p>
                        </div>

                        <div className="mt-5 rounded-xl bg-[#FFF9F5] p-5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#B9828E]">
                            Suggested Caption
                          </p>
                          <p className="mt-3 text-sm leading-7 text-[#76545B]">
                            {item.caption}
                          </p>
                        </div>

                        <div className="mt-5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#B9828E]">
                            Hashtags
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.hashtags.map((hashtag) => (
                              <span
                                key={hashtag}
                                className="rounded-full bg-[#F7E6E9] px-3 py-2 text-xs text-[#76545B]"
                              >
                                {hashtag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 border-t border-[#F1E2E5] pt-5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#B9828E]">
                            Call to Action
                          </p>
                          <p className="mt-2 text-sm font-semibold text-[#603C45]">
                            {item.cta}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>



            {/* 08 - SOCIAL MEDIA PROMOTION STRATEGY */}
            <section className="border-t border-black/10 py-16">
              <div className="grid gap-14 md:grid-cols-[0.5fr_1.5fr]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
                    08 · Promotion Strategy
                  </p>
                </div>

                <div className="max-w-3xl">
                  <h2 className="text-3xl font-semibold text-[#603C45]">
                    Social Media Promotion Strategy
                  </h2>

                  <p className="mt-5 text-base leading-7 text-[#76545B]">
                    Planned an organic Instagram promotion strategy to
                    build brand awareness, introduce Glow Theory's
                    skincare range and encourage potential customers
                    to explore the products.
                  </p>

                  <div className="mt-10 grid gap-5 sm:grid-cols-2">
                    <article className="rounded-2xl border border-[#EBCBD2] bg-white p-6">
                      <h3 className="text-lg font-semibold text-[#603C45]">
                        01. Brand Awareness
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        Share brand introduction posts, product visuals
                        and skincare-focused content to establish
                        Glow Theory's identity and attract relevant
                        audiences.
                      </p>
                    </article>

                    <article className="rounded-2xl border border-[#EBCBD2] bg-white p-6">
                      <h3 className="text-lg font-semibold text-[#603C45]">
                        02. Product Promotion
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        Highlight product benefits, key ingredients
                        and product features through feed posts,
                        stories and promotional creatives.
                      </p>
                    </article>

                    <article className="rounded-2xl border border-[#EBCBD2] bg-white p-6">
                      <h3 className="text-lg font-semibold text-[#603C45]">
                        03. Audience Engagement
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        Use story polls, questions, skincare tips
                        and interactive prompts to encourage
                        conversations and audience participation.
                      </p>
                    </article>

                    <article className="rounded-2xl border border-[#EBCBD2] bg-white p-6">
                      <h3 className="text-lg font-semibold text-[#603C45]">
                        04. Website Traffic
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        Include clear calls to action in promotional
                        content and direct interested users to the
                        brand website to explore the skincare range.
                      </p>
                    </article>
                  </div>

                  <div className="mt-8 rounded-2xl bg-[#FFF9F5] p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B9828E]">
                      Content Distribution
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#76545B]">
                      Instagram feed posts would establish the brand's
                      visual identity, stories would support regular
                      interaction, and promotional creatives would
                      highlight selected products and offers.
                    </p>
                  </div>
                </div>
              </div>
            </section>




            {/* 09 - AUDIENCE ENGAGEMENT STRATEGY */}
            <section className="border-t border-black/10 py-16">
              <div className="grid gap-14 md:grid-cols-[0.5fr_1.5fr]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
                    09 · Audience Engagement
                  </p>
                </div>

                <div className="max-w-3xl">
                  <h2 className="text-3xl font-semibold text-[#603C45]">
                    Building Audience Engagement
                  </h2>

                  <p className="mt-5 text-base leading-7 text-[#76545B]">
                    Planned interactive content to encourage conversations,
                    understand audience interests and create a more
                    connected skincare community around Glow Theory.
                  </p>

                  <div className="mt-10 space-y-5">
                    <article className="rounded-2xl border border-[#EBCBD2] bg-white p-6 sm:p-8">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B9828E]">
                        Instagram Stories
                      </p>
                      <h3 className="mt-3 text-xl font-semibold text-[#603C45]">
                        Polls and Questions
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        Use skincare preference polls, question stickers
                        and product-related questions to invite followers
                        to share their interests and routines.
                      </p>
                      <p className="mt-4 text-sm font-medium text-[#987780]">
                        Example: "What's your biggest skincare concern?"
                      </p>
                    </article>

                    <article className="rounded-2xl border border-[#EBCBD2] bg-white p-6 sm:p-8">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B9828E]">
                        Educational Content
                      </p>
                      <h3 className="mt-3 text-xl font-semibold text-[#603C45]">
                        Tips and Product Guidance
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        Share simple skincare tips, product usage
                        suggestions and ingredient-focused content
                        to provide useful information to followers.
                      </p>
                    </article>

                    <article className="rounded-2xl border border-[#EBCBD2] bg-white p-6 sm:p-8">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B9828E]">
                        Community Interaction
                      </p>
                      <h3 className="mt-3 text-xl font-semibold text-[#603C45]">
                        Comments and Direct Messages
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        Encourage users to comment on posts, respond
                        to story interactions and ask product-related
                        questions. Timely, helpful responses can
                        strengthen audience relationships.
                      </p>
                    </article>

                    <article className="rounded-2xl border border-[#EBCBD2] bg-white p-6 sm:p-8">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B9828E]">
                        Promotional Engagement
                      </p>
                      <h3 className="mt-3 text-xl font-semibold text-[#603C45]">
                        Offers and Calls to Action
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        Use relevant promotional stories and clear
                        calls to action to encourage interested users
                        to explore products and visit the website.
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            </section>




            {/* 10 - EMAIL MARKETING STRATEGY */}
            <section className="border-t border-black/10 py-16">
              <div className="grid gap-14 md:grid-cols-[0.5fr_1.5fr]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
                    10 · Email Strategy
                  </p>
                </div>

                <div className="max-w-3xl">
                  <h2 className="text-3xl font-semibold text-[#603C45]">
                    Email Marketing Strategy
                  </h2>

                  <p className="mt-5 text-base leading-7 text-[#76545B]">
                    Planned a simple email communication journey to
                    introduce new subscribers to Glow Theory, showcase
                    skincare products and encourage customers to explore
                    the brand's collection.
                  </p>

                  <div className="mt-10 space-y-6">
                    <article className="rounded-2xl border border-[#EBCBD2] bg-white p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="rounded-full bg-[#F7E6E9] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#76545B]">
                          Email 01
                        </span>
                        <span className="text-xs font-medium text-[#987780]">
                          Welcome Email
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-semibold text-[#603C45]">
                        Introducing the Brand
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        Designed to welcome new subscribers, introduce
                        Glow Theory's skincare philosophy and create
                        a positive first impression.
                      </p>

                      <p className="mt-4 text-sm leading-7 text-[#76545B]">
                        <strong>Objective:</strong> Build brand awareness
                        and establish an initial connection with new
                        subscribers.
                      </p>
                    </article>

                    <article className="rounded-2xl border border-[#EBCBD2] bg-white p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="rounded-full bg-[#F7E6E9] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#76545B]">
                          Email 02
                        </span>
                        <span className="text-xs font-medium text-[#987780]">
                          Product Launch Email
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-semibold text-[#603C45]">
                        Highlighting the Product Collection
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#76545B]">
                        Created to showcase a featured skincare product,
                        communicate its key benefits and encourage
                        subscribers to discover more.
                      </p>

                      <p className="mt-4 text-sm leading-7 text-[#76545B]">
                        <strong>Objective:</strong> Generate product
                        interest and encourage visits to the brand website.
                      </p>
                    </article>
                  </div>

                  {/* <div className="mt-8 rounded-2xl bg-[#FFF9F5] p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B9828E]">
                      Suggested Email Journey
                    </p>

                    <div className="mt-5 space-y-4">
                      <div>
                        <p className="text-sm font-semibold text-[#603C45]">
                          1. Subscriber signs up
                        </p>
                        <p className="mt-1 text-sm text-[#76545B]">
                          A visitor subscribes to receive brand updates.
                        </p>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#603C45]">
                          2. Welcome email
                        </p>
                        <p className="mt-1 text-sm text-[#76545B]">
                          The brand introduces itself and welcomes
                          the subscriber.
                        </p>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#603C45]">
                          3. Product launch email
                        </p>
                        <p className="mt-1 text-sm text-[#76545B]">
                          A follow-up email highlights a featured
                          product and invites the subscriber to explore it.
                        </p>
                      </div>
                    </div>
                  </div> */}
                </div>
              </div>
            </section>





            {/* PROJECT NOTE */}
            <section className="border-t border-black/10 py-12">
              <div className="rounded-2xl bg-[#F1E2E5] p-7 sm:p-9">
                <h2 className="text-lg font-semibold text-[#603C45]">
                  Project Note
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-[#76545B]">
                  Glow Theory is a fictional skincare brand created
                  as a self-initiated portfolio project. All branding,
                  product concepts, promotional offers and email
                  designs are conceptual deliverables. No real
                  advertising results, sales or customer engagement
                  figures are being claimed.
                </p>
              </div>
            </section>
          </>
        ) : (
          /* PROJECT 01 - BREW & BEAN CASE STUDY */
          <div className="grid gap-14 border-t border-black/10 py-16 md:grid-cols-[0.5fr_1.5fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                Overview
              </p>
            </div>

            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold">
                Objective
              </h2>

              <p className="mt-5 text-base leading-7 text-[#686862]">
                This self-initiated project was created to apply
                digital marketing concepts to a practical business
                scenario and explore how audience, messaging and
                digital experience can work together.
              </p>

              <h2 className="mt-14 text-3xl font-semibold">
                Strategy
              </h2>

              <p className="mt-5 text-base leading-7 text-[#686862]">
                The project focuses on understanding the target
                audience, defining a clear objective, developing
                relevant messaging and creating a digital experience
                aligned with the desired action.
              </p>

              <h2 className="mt-14 text-3xl font-semibold">
                What I Learned
              </h2>

              <ul className="mt-5 space-y-3 text-base leading-7 text-[#686862]">
                <li>
                  • Audience should guide the message and creative direction.
                </li>
                <li>
                  • Every campaign should have a clear objective.
                </li>
                <li>
                  • Marketing decisions should connect back to measurable actions.
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* PROJECT GALLERY */}
        {project.galleryGroups && project.galleryGroups.length > 0 ? (
          <div className="border-t border-black/10 py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9828E]">
              Glow Theory · Creative Showcase
            </p>

            <div className="mt-12 space-y-16">
              {project.galleryGroups.map((group) => (
                <section key={group.title}>
              
{/* GALLERY HEADING AND CANVA LINK */}
<div className="mb-7">
  <h2 className="text-2xl font-semibold text-[#603C45]">
    {group.title}
  </h2>

  <p className="mt-2 text-sm text-[#987780]">
    {group.images.length} creative
    {group.images.length === 1 ? "" : "s"}
  </p>

  {isGlowTheoryProject && glowTheoryCanvaLinks[group.title] && (
    <a
      href={glowTheoryCanvaLinks[group.title]}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#EBCBD2] bg-white px-5 py-3 text-sm font-semibold text-[#76545B] transition hover:bg-[#F1E2E5]"
    >
      View on Canva
      <span aria-hidden="true">↗</span>
    </a>
  )}
</div>


                  {/* GALLERY IMAGES */}
                  <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {group.images.map((image) => (
                      <div
                        key={image.src}
                        className={`relative w-full overflow-hidden rounded-2xl bg-[#FFF9F5] ${
                          group.title === "Instagram Stories"
                            ? "aspect-[9/16]"
                            : group.title === "Email Marketing"
                              ? "aspect-[1/2]"
                              : "aspect-[4/5]"
                        }`}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-contain p-2"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        ) : project.gallery && project.gallery.length > 0 ? (
          <div className="border-t border-black/10 py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
              {isLeadGenerationProject
                ? "Instagram Advertising Creatives"
                : "Design Mockups"}
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((image) => (
                <div
                  key={image.src}
                  className={`relative ${
                    isLeadGenerationProject
                      ? image.src.includes("story-ad")
                        ? "aspect-[9/16]"
                        : "aspect-[4/5]"
                      : "aspect-[3/4]"
                  } overflow-hidden rounded-2xl ${project.color}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-3"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* PROJECT TAGS */}
        <div className="border-t border-black/10 py-12">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-black/10 px-4 py-2 text-sm text-[#666660]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* BACK TO PROJECTS */}
        <div className="border-t border-black/10 py-12">
          <Link
            href="/#work"
            className="inline-flex items-center gap-3 text-sm font-semibold text-[#1f5c4a] transition-all hover:gap-5"
          >
            ← Explore more projects
          </Link>
        </div>
      </div>
    </main>
  );
}
