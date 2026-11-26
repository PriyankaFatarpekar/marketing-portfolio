
export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  color: string;
  cover?: string;

  gallery?: {
    src: string;
    alt: string;
  }[];

  galleryGroups?: {
    title: string;
    canvaUrl?: string;
    images: {
      src: string;
      alt: string;
    }[];
  }[];

  contentCalendar?: {
    day: string;
    contentType: string;
    topic: string;
    objective: string;
    caption: string;
    hashtags: string[];
    cta: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "brew-and-bean",
    number: "01",
    title: "Brew & Bean Café",
    category: "Social Media Marketing",
    description:
      "Instagram content strategy for a Dubai-based café — designed a cohesive post, carousel and profile system to build brand presence and drive engagement.",
    tags: [
      "Instagram Strategy",
      "Content Design",
      "Branding",
      "Canva",
    ],
    color: "bg-[#f2ede2]",
    cover: "/Assets/logo.png",
    gallery: [
      {
        src: "/Assets/instapost1.webp",
        alt: "Brew & Bean Instagram feed post mockup",
      },
      {
        src: "/Assets/carousel.png",
        alt: "Brew & Bean 6-slide carousel mockup",
      },
      {
        src: "/Assets/instapost2.webp",
        alt: "Brew & Bean Instagram profile grid mockup",
      },
    ],
  },

  {
    slug: "skyline-properties",
    number: "02",
    title: "Skyline Properties",
    category: "Website Development, SEO & Analytics",
    description:
      "A digital marketing and website concept for a fictional Dubai real estate brand, combining a responsive property website with keyword research, on-page SEO, technical SEO principles, content strategy and practical analytics implementation.",
    tags: [
      "Website Development",
      "SEO Strategy",
      "Keyword Research",
      "On-Page SEO",
      "Technical SEO",
      "Content Marketing",
      "Google Search Console",
      "Google Analytics 4",
      "PageSpeed Insights",
      "Next.js",
    ],
    color: "bg-[#14243A]",
    cover: "/Assets/skyline.png",
  },

  {
    slug: "skyline-lead-generation",
    number: "03",
    title: "Skyline Properties – Lead Generation Campaign",
    category: "Digital Marketing & Advertising",
    description:
      "A simulated Dubai real estate lead generation campaign featuring Google Ads planning, Meta Ads strategy, a dedicated landing page, conversion tracking planning and Instagram advertising creatives designed to attract potential property buyers.",
    tags: [
      "Google Ads",
      "Meta Ads",
      "Lead Generation",
      "Campaign Strategy",
      "Landing Page",
      "Instagram Advertising",
      "Canva",
      "Ad Creative Design",
      "Conversion Tracking",
    ],
    color: "bg-[#182B35]",
    cover: "/Assets/skyline-campaign/feed-ad-01-dubai-marina.png",
    gallery: [
      {
        src: "/Assets/skyline-campaign/feed-ad-01-dubai-marina.png",
        alt: "Instagram feed advertisement for Dubai Marina luxury apartments",
      },
      {
        src: "/Assets/skyline-campaign/feed-ad-02-dubai-hills.png",
        alt: "Instagram feed advertisement for Dubai Hills family villas",
      },
      {
        src: "/Assets/skyline-campaign/feed-ad-03-downtown-dubai.png",
        alt: "Instagram feed advertisement for Downtown Dubai luxury penthouses",
      },
      {
        src: "/Assets/skyline-campaign/story-ad-01-dubai-marina.png",
        alt: "Instagram story advertisement for Dubai Marina luxury apartments",
      },
    ],
  },

  {
    slug: "glow-theory",
    number: "04",
    title: "Glow Theory",
    category: "Social Media, Content & Email Marketing",
    description:
      "A self-initiated digital marketing project for a fictional UAE skincare brand, featuring brand identity, Instagram content, promotional advertising creatives and email marketing campaigns.",
    tags: [
      "Brand Identity",
      "Social Media Marketing",
      "Instagram Content",
      "Content Creation",
      "Promotional Ads",
      "Email Marketing",
      "Canva",
    ],
    color: "bg-[#F7E6E9]",
    cover: "/Assets/brand/brand-cover.png",

    galleryGroups: [
      {
        title: "Brand Identity",
        canvaUrl: "https://canva.link/tf328n366qy9irz",
        images: [
          {
            src: "/Assets/brand/brand-cover.png",
            alt: "Glow Theory brand cover",
          },
          {
            src: "/Assets/brand/brand-identity.png",
            alt: "Glow Theory brand identity design",
          },
        ],
      },
      {
        title: "Instagram Feed Posts",
        canvaUrl: "https://canva.link/fn6qdu2ea3ktq83",
        images: [
          {
            src: "/Assets/instagram-posts/post-01-glow-boost.png",
            alt: "Glow Boost Serum Instagram post",
          },
          {
            src: "/Assets/instagram-posts/post-02-dew-drop.png",
            alt: "Dew Drop Moisturizer Instagram post",
          },
          {
            src: "/Assets/instagram-posts/post-03-pure-balance.png",
            alt: "Pure Balance Cleanser Instagram post",
          },
          {
            src: "/Assets/instagram-posts/post-04-brand-awareness.png",
            alt: "Glow Theory brand awareness Instagram post",
          },
        ],
      },
      {
        title: "Instagram Stories",
        canvaUrl: "https://canva.link/tenize0leizvggd",
        images: [
          {
            src: "/Assets/instagram-stories/story-01-brand-intro.png",
            alt: "Glow Theory brand introduction story",
          },
          {
            src: "/Assets/instagram-stories/story-02-serum-spotlight.png",
            alt: "Glow Boost Serum Instagram story",
          },
          {
            src: "/Assets/instagram-stories/story-03-special-offer.png",
            alt: "Glow Theory special offer story",
          },
        ],
      },
      {
        title: "Promotional Ads",
        canvaUrl: "https://canva.link/o63rxdy3c35h5y3",
        images: [
          {
            src: "/Assets/promotional-ads/ad-01-glow-boost.png",
            alt: "Glow Boost Serum promotional advertisement",
          },
          {
            src: "/Assets/promotional-ads/ad-02-dew-drop.png",
            alt: "Dew Drop Moisturizer promotional advertisement",
          },
        ],
      },
      {
        title: "Email Marketing",
        canvaUrl: "https://canva.link/h7etuqzoyqpcbjd",
        images: [
          {
            src: "/Assets/email-marketing/welcome-email.png",
            alt: "Glow Theory welcome email",
          },
          {
            src: "/Assets/email-marketing/product-launch-email.png",
            alt: "Glow Theory product launch email",
          },
        ],
      },
    ],

    contentCalendar: [
      {
        day: "Day 1",
        contentType: "Instagram Feed Post",
        topic: "Introducing Glow Theory",
        objective: "Build brand awareness and introduce the brand identity.",
        caption:
          "Meet Glow Theory — skincare made to celebrate your natural glow. Discover a simple approach to skincare with products designed to become part of your everyday routine. Your Skin. Your Glow. Your Theory.",
        hashtags: [
          "#GlowTheory",
          "#SkincareUAE",
          "#SkincareRoutine",
          "#NaturalGlow",
          "#BeautyCommunity",
        ],
        cta: "Follow us and discover your glow.",
      },
      {
        day: "Day 2",
        contentType: "Instagram Story",
        topic: "Getting to know your skincare routine",
        objective: "Encourage audience interaction through a poll.",
        caption:
          "Let's talk skincare! What's the most important step in your daily routine?",
        hashtags: [
          "#SkincareTalk",
          "#SkincareCommunity",
          "#GlowTheory",
        ],
        cta: "Vote in our story poll.",
      },
      {
        day: "Day 3",
        contentType: "Instagram Feed Post",
        topic: "Glow Boost Serum spotlight",
        objective: "Increase awareness of the featured skincare product.",
        caption:
          "A little extra care goes a long way. Meet Glow Boost Serum, your next step towards a fresh and radiant-looking skincare routine. Make time for the glow you deserve.",
        hashtags: [
          "#GlowBoost",
          "#FaceSerum",
          "#SkincareEssentials",
          "#GlowTheory",
          "#UAEBeauty",
        ],
        cta: "Explore the Glow Boost Serum.",
      },
      {
        day: "Day 4",
        contentType: "Instagram Story",
        topic: "Simple everyday skincare tips",
        objective: "Educate followers and encourage story engagement.",
        caption:
          "Good skincare starts with consistency. Keep your routine simple, choose products that suit your skin and remember to protect your skin with SPF during the day.",
        hashtags: [
          "#SkincareTips",
          "#DailySkincare",
          "#HealthySkinHabits",
        ],
        cta: "Save these tips and share your routine with us.",
      },
      {
        day: "Day 5",
        contentType: "Promotional Advertisement",
        topic: "Glow Boost Serum promotion",
        objective: "Generate product interest and encourage website visits.",
        caption:
          "Ready to give your skincare routine a refresh? Discover Glow Boost Serum and make your everyday skincare feel a little more special.",
        hashtags: [
          "#GlowBoostSerum",
          "#SkincarePromotion",
          "#GlowTheory",
          "#BeautyUAE",
        ],
        cta: "Shop the collection.",
      },
      {
        day: "Day 6",
        contentType: "Instagram Feed Post + Story",
        topic: "Dew Drop Moisturizer and audience interaction",
        objective: "Highlight another product and encourage engagement.",
        caption:
          "Your daily dose of hydration. Meet Dew Drop Moisturizer, a fresh addition to your skincare routine. What's your favourite part of your daily skincare ritual?",
        hashtags: [
          "#DewDrop",
          "#Moisturizer",
          "#HydrationRoutine",
          "#GlowTheory",
          "#SkincareUAE",
        ],
        cta: "Tell us your favourite skincare step.",
      },
      {
        day: "Day 7",
        contentType: "Instagram Feed Post + Promotional Advertisement",
        topic: "Weekly brand reminder and product promotion",
        objective: "Reinforce brand recall and encourage product consideration.",
        caption:
          "A week of little skincare moments, a little self-care and a little more glow. Explore the Glow Theory collection and find the products that fit your routine.",
        hashtags: [
          "#GlowTheory",
          "#SkincareJourney",
          "#BeautyRoutine",
          "#SelfCare",
          "#UAEBeauty",
        ],
        cta: "Discover the Glow Theory collection.",
      },
    ],
  },
];
