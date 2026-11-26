
import Image from "next/image";
import Link from "next/link";

const propertyFeatures = [
  {
    title: "Waterfront Lifestyle",
    description:
      "Experience the vibrant waterfront atmosphere and beautiful marina surroundings.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900",
  },
  {
    title: "Modern Living",
    description:
      "Explore contemporary apartment interiors designed for comfortable city living.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
  },
  {
    title: "Premium Amenities",
    description:
      "Discover lifestyle amenities and convenient access to dining and entertainment.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
  },
];

export default function DubaiRealEstatePage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* NAVBAR */}
      <nav className="absolute left-0 top-0 z-20 w-full border-b border-white/20 px-6 py-5 text-white md:px-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/project-3/dubai-real-estate"
            className="text-xl font-semibold tracking-wide"
          >
            SKYLINE<span className="text-[#d5b47a]">.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="#home" className="hover:text-[#d5b47a]">
              Home
            </a>
            <a href="#about" className="hover:text-[#d5b47a]">
              About
            </a>
            <a href="#features" className="hover:text-[#d5b47a]">
              Lifestyle
            </a>
            <a href="#contact" className="hover:text-[#d5b47a]">
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-[#d5b47a] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[720px] items-center bg-[#171717] px-6 py-32 text-white md:px-16"
      >
        <Image
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=2000"
          alt="Dubai city skyline"
          fill
          priority
          unoptimized
          className="object-cover opacity-50"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#d5b47a]">
            Exclusive Dubai Marina Properties
          </p>

          <h1 className="max-w-3xl text-5xl font-semibold leading-tight md:text-7xl">
            Discover a Life
            <br />
            Beyond Ordinary.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
            Explore luxury apartment living in Dubai Marina.
            Find a property that matches your lifestyle and
            investment interests.
          </p>

          <a
            href="#contact"
            className="mt-9 inline-block rounded-full bg-[#d5b47a] px-8 py-4 text-sm font-semibold text-black transition hover:bg-white"
          >
            Explore Properties →
          </a>

          <p className="mt-5 text-xs text-white/60">
            Independent concept campaign · No live property listings
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#aa8953]">
              About Dubai Marina
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
              A destination for
              <br />
              elevated living.
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Dubai Marina brings together waterfront views,
              contemporary architecture, dining, leisure and
              convenient city living. Discover the possibilities
              of owning an apartment in one of Dubai's best-known
              residential destinations.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-block border-b border-[#aa8953] pb-2 text-sm font-semibold"
            >
              Request Property Information →
            </a>
          </div>

          <div className="relative h-[420px] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200"
              alt="Luxury apartment interior"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-[#f7f6f3] px-6 py-24 md:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#aa8953]">
              The Dubai Marina Experience
            </p>

            <h2 className="mt-5 text-4xl font-semibold md:text-5xl">
              Discover what makes it special.
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Explore the lifestyle, interiors and amenities
              associated with luxury apartment living.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {propertyFeatures.map((feature) => (
              <article key={feature.title}>
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    unoptimized
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / ENQUIRY */}
      <section id="contact" className="px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#aa8953]">
              Start Your Property Journey
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
              Find your place
              <br />
              in Dubai Marina.
            </h2>

            <p className="mt-6 max-w-md leading-8 text-gray-600">
              Interested in exploring luxury apartments?
              Submit an enquiry and let us know your property
              preferences.
            </p>

            <div className="mt-10 space-y-4 text-sm text-gray-600">
              <p>Location: Dubai Marina, Dubai, UAE</p>
              <p>Campaign: Luxury Apartment Enquiries</p>
            </div>
          </div>

          <form
            action="/project-3/dubai-real-estate/thank-you"
            method="GET"
            className="space-y-5 rounded-2xl bg-[#f7f6f3] p-7 md:p-10"
          >
            <h3 className="text-2xl font-semibold">
              Property Enquiry
            </h3>

            <p className="text-sm text-gray-500">
              Fill in your details to express your interest.
            </p>

            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#aa8953]"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#aa8953]"
              />
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#aa8953]"
              />
            </div>

            <div>
              <label htmlFor="budget" className="mb-2 block text-sm font-medium">
                Preferred Budget
              </label>
              <select
                id="budget"
                name="budget"
                required
                defaultValue=""
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#aa8953]"
              >
                <option value="" disabled>
                  Select your budget
                </option>
                <option value="Below AED 1 million">
                  Below AED 1 million
                </option>
                <option value="AED 1–2 million">
                  AED 1–2 million
                </option>
                <option value="AED 2–3 million">
                  AED 2–3 million
                </option>
                <option value="Above AED 3 million">
                  Above AED 3 million
                </option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#b18e55] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#92713e]"
            >
              Submit Enquiry →
            </button>

            <p className="text-xs leading-5 text-gray-500">
              Demonstration form for a portfolio concept.
              Do not enter real personal information. No
              enquiry data is stored or sent to an agency.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#171717] px-6 py-8 text-center text-sm text-white/60">
        <p className="font-semibold tracking-widest text-white">
          SKYLINE PROPERTIES
        </p>
        <p className="mt-3">
          Independent digital advertising portfolio concept.
        </p>
        <p className="mt-2 text-xs">
          © {new Date().getFullYear()} · All rights reserved.
        </p>
      </footer>
    </main>
  );
}
