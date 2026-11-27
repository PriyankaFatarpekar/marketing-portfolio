
import { ArrowRight, MapPin, Users, Palette, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[76px]">
      <div className="container-width">
        <div className="grid min-h-[calc(100vh-76px)] items-center gap-16 py-20 lg:grid-cols-[1.2fr_0.8fr]">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#1f5c4a]/20 bg-[#dfece7] px-4 py-2 text-sm font-medium text-[#1f5c4a]">
              <span className="h-2 w-2 rounded-full bg-[#1f5c4a]" />
              Open to Digital Marketing Opportunities
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.03] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
              Digital marketing
              <span className="block text-[#1f5c4a]">
                with a technical edge.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-7 text-[#65655f] sm:text-lg">
              I combine a background in web development with digital
              marketing, content, SEO and campaign strategy to create
              user-focused digital experiences.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-[#1f5c4a] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1"
              >
                View My Work
                <ArrowRight size={16} strokeWidth={1.8} />
              </a>

              <a
                href="#contact"
                className="rounded-full border border-black/15 px-6 py-3.5 text-sm font-semibold transition hover:bg-white"
              >
                Get In Touch
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#595952]">
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} strokeWidth={1.8} className="text-[#1f5c4a]" />
                Based in Sharjah, UAE
              </span>

              <ArrowRight
                size={16}
                strokeWidth={1.8}
                className="text-[#a3a39b]"
              />

              <span>Open to opportunities in Dubai & Sharjah</span>
            </div>
          </div>

          {/* RIGHT SIDE - DIGITAL MARKETING APPROACH */}
          <div className="relative hidden lg:block">
            <div className="relative ml-auto max-w-[440px] overflow-hidden rounded-[36px] border border-[#1f5c4a]/10 bg-[#e8f0eb] p-8 shadow-[0_24px_70px_rgba(31,92,74,0.09)]">

              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#1f5c4a]/[0.06]" />
              <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full border border-[#1f5c4a]/10" />

              <div className="relative">

                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1f5c4a]">
                    My Approach
                  </p>

                  <span className="rounded-full border border-[#1f5c4a]/15 bg-white/70 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-[#1f5c4a]">
                    DIGITAL MARKETING
                  </span>
                </div>

                <h2 className="mt-10 max-w-[300px] text-3xl font-semibold leading-tight tracking-tight text-[#244b3e]">
                  From insight to meaningful experiences.
                </h2>

                <p className="mt-3 max-w-[310px] text-sm leading-6 text-[#61776b]">
                  Combining audience understanding, creative thinking
                  and continuous improvement.
                </p>

                <div className="mt-10 space-y-7">

                  <div className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#1f5c4a] shadow-sm">
                      <Users size={21} strokeWidth={1.7} />
                    </div>

                    <div className="pt-1">
                      <p className="text-base font-semibold text-[#244b3e]">
                        01. Understand
                      </p>
                      <p className="mt-1 text-sm leading-6 text-[#61776b]">
                        Explore audience needs, behaviour and goals.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#1f5c4a] shadow-sm">
                      <Palette size={21} strokeWidth={1.7} />
                    </div>

                    <div className="pt-1">
                      <p className="text-base font-semibold text-[#244b3e]">
                        02. Create
                      </p>
                      <p className="mt-1 text-sm leading-6 text-[#61776b]">
                        Build engaging content and digital experiences.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#1f5c4a] shadow-sm">
                      <TrendingUp size={21} strokeWidth={1.7} />
                    </div>

                    <div className="pt-1">
                      <p className="text-base font-semibold text-[#244b3e]">
                        03. Improve
                      </p>
                      <p className="mt-1 text-sm leading-6 text-[#61776b]">
                        Review insights and refine digital strategies.
                      </p>
                    </div>
                  </div>

                </div>

                <div className="mt-10 border-t border-[#1f5c4a]/15 pt-5">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#557365]">
                    <span>Strategy</span>
                    <span>Creativity</span>
                    <span>Growth</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
