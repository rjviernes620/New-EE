import { motion } from "motion/react";
import heroImage from "../assets/renewable-landscape.png";
import { aboutData, blogPosts, services } from "../data/siteData";
import { Link } from "../router";
import Icon from "../components/Icons";
import {
  AnimatedCounter,
  EASE_OUT_EXPO,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "../components/Motion";

export function HomePage() {
  const featuredInsights = blogPosts.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[820px] overflow-hidden bg-[#122e26] text-white">
        <motion.img
          src={heroImage}
          alt="Solar panels and wind turbines across a green landscape"
          initial={{ scale: 1.06, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.3, ease: EASE_OUT_EXPO }}
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,40,32,0.98)_0%,rgba(13,40,32,0.88)_36%,rgba(13,40,32,0.38)_70%,rgba(13,40,32,0.14)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(9,27,22,0.5)_0%,transparent_46%)]" />

        <div className="relative mx-auto flex min-h-[820px] max-w-[1400px] flex-col justify-end px-6 pb-14 pt-32 lg:px-10 lg:pb-16">
          <div className="max-w-3xl pb-16 lg:pb-20">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#c9f66f]" />
              Independent energy consultancy since 1994
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="font-display max-w-[780px] text-[clamp(3.3rem,7vw,6.8rem)] leading-[0.93] tracking-[-0.055em]"
            >
              Better energy.
              <br />
              <span className="text-[#c9f66f]">Brighter business.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="mt-8 max-w-xl text-lg leading-8 text-white/75 md:text-xl"
            >
              We help UK organisations buy smarter, cut operational waste, stay ahead of ESOS & SECR
              compliance, and build credible Net Zero roadmaps—grounded in Chartered engineering
              reality.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                to="/contact"
                className="group flex items-center justify-center gap-3 rounded-full bg-[#c9f66f] px-7 py-4 font-semibold text-[#17342b] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Icon name="calendar" className="h-4 w-4" />
                <span>Book a discovery call</span>
                <Icon
                  name="arrow"
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/services"
                className="flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                Explore all 6 services
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.42, ease: EASE_OUT_EXPO }}
            className="grid border-t border-white/20 pt-7 text-sm text-white/70 sm:grid-cols-3"
          >
            <p className="flex items-center gap-2 py-2">
              <Icon name="check" className="h-4 w-4 text-[#c9f66f]" /> Chartered Engineer led (FEI)
            </p>
            <p className="flex items-center gap-2 py-2">
              <Icon name="check" className="h-4 w-4 text-[#c9f66f]" /> 100% independent advice
            </p>
            <p className="flex items-center gap-2 py-2 sm:justify-end">
              <Icon name="check" className="h-4 w-4 text-[#c9f66f]" /> Private & public sector UK-wide
            </p>
          </motion.div>
        </div>
      </section>

      {/* Editorial Positioning */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.72fr_1.5fr]">
          <Reveal>
            <p className="eyebrow">Energy, made clearer</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display max-w-4xl text-4xl leading-[1.08] tracking-[-0.04em] text-[#17342b] md:text-6xl">
              The energy market is complex.
              <span className="text-[#7e9589]"> Working with us isn't.</span>
            </h2>
            <div className="mt-10 grid gap-7 border-t border-[#17342b]/15 pt-8 md:grid-cols-2">
              <p className="leading-7 text-[#52685f]">
                Since 1994, Economic Energy has paired hands-on engineering inspections with sharp
                market and regulatory clarity—giving finance and operations leaders total confidence
                in every decision.
              </p>
              <div className="flex flex-col justify-between gap-5">
                <p className="leading-7 text-[#52685f]">
                  No hardware sales pitch. No junior hand-offs. Just senior Chartered guidance from
                  initial discovery call to verified savings.
                </p>
                <Link
                  to="/about#team"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#17342b]"
                >
                  <span>Meet our team & heritage</span>
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-[#17342b]/10 bg-[#f8faf5] p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7e9589]">
                  Trusted by private & public estates
                </span>
                <Link
                  to="/about#clients"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#2d6b55] transition-colors hover:text-[#17342b]"
                >
                  <span>See clients we've worked with</span>
                  <Icon
                    name="arrow"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {aboutData.clients.map((client) => (
                  <Link
                    key={client.name}
                    to="/about#clients"
                    className="rounded-full border border-[#17342b]/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#17342b] transition-colors hover:border-[#17342b] hover:bg-[#17342b] hover:text-[#c9f66f]"
                  >
                    {client.name}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Dedicated Services Showcase (All 6 Pages) */}
      <section className="bg-[#eaf0e6] px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className="font-display mt-4 max-w-2xl text-5xl leading-[1.02] tracking-[-0.045em] md:text-7xl">
                Energy that works harder.
              </h2>
            </div>
            <div className="max-w-md space-y-4">
              <p className="leading-7 text-[#52685f]">
                Explore each dedicated practice area—from statutory ESOS and SECR compliance to
                on-site plant audits and Net Zero execution.
              </p>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#17342b]"
              >
                <span>View full services overview</span>
                <Icon
                  name="arrow"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          <StaggerGroup className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex min-h-[340px] flex-col rounded-[28px] bg-[#f8faf5] p-7 transition-all duration-300 hover:-translate-y-2 hover:bg-[#17342b] hover:text-white hover:shadow-[0_24px_60px_rgba(16,40,32,0.16)] md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#7e9589] group-hover:text-[#c9f66f]">
                      {service.number}
                    </span>
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-[#e3eddb] text-[#17342b] transition-colors group-hover:bg-[#c9f66f]">
                      <Icon name={service.icon} className="h-6 w-6" />
                    </span>
                  </div>
                  <div className="mt-auto pt-8">
                    <h3 className="font-display text-3xl tracking-[-0.035em]">{service.title}</h3>
                    <p className="mt-3 leading-7 text-[#66796f] transition-colors group-hover:text-white/70">
                      {service.navSummary}
                    </p>
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold">
                      Explore service
                      <Icon
                        name="arrow"
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#17342b] px-6 py-24 text-white lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] bg-[#21483b] p-8 md:min-h-[540px] md:p-12">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full border border-[#c9f66f]/25"
              />
              <motion.div
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ duration: 7, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 -right-10 h-72 w-72 rounded-full border border-[#c9f66f]/35"
              />
              <div className="absolute bottom-5 right-5 h-48 w-48 rounded-full bg-[#c9f66f]" />
              <Icon
                name="sun"
                className="absolute bottom-[86px] right-[86px] h-16 w-16 text-[#17342b]"
              />
              <p className="eyebrow !text-[#c9f66f]">Our promise</p>
              <p className="font-display relative mt-8 max-w-md text-4xl leading-[1.08] tracking-[-0.04em] md:text-6xl">
                Progress you can see. Advice you can trust.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-center">
            <p className="eyebrow !text-[#c9f66f]">A smarter approach</p>
            <h2 className="font-display mt-5 text-4xl leading-[1.05] tracking-[-0.04em] md:text-6xl">
              We stay close from first conversation to final result.
            </h2>
            <div className="mt-12 space-y-0">
              {[
                [
                  "Understand",
                  "We start with your buildings, meters, regulatory deadlines, and commercial pressures.",
                ],
                [
                  "Simplify",
                  "We turn dense engineering and tariff data into clear options ranked by real payback.",
                ],
                [
                  "Deliver",
                  "We sign off statutory submissions, brief your teams, and track measurable reductions.",
                ],
              ].map(([title, description], index) => (
                <div
                  key={title}
                  className="grid grid-cols-[44px_1fr] gap-4 border-t border-white/15 py-7"
                >
                  <span className="text-sm font-semibold text-[#c9f66f]">0{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mt-2 max-w-md leading-7 text-white/60">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="grid items-end gap-10 md:grid-cols-2">
            <div>
              <p className="eyebrow">Why Economic Energy</p>
              <h2 className="font-display mt-5 text-5xl leading-[1.02] tracking-[-0.045em] md:text-7xl">
                Human expertise.
                <br />
                <span className="text-[#7e9589]">Real impact.</span>
              </h2>
            </div>
            <p className="max-w-lg pb-2 text-lg leading-8 text-[#52685f]">
              Your priorities lead the way. Every engagement combines over three decades of UK
              energy engineering experience with straight-talking commercial honesty.
            </p>
          </Reveal>

          <StaggerGroup className="mt-16 grid divide-y divide-[#17342b]/15 border-y border-[#17342b]/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            <StaggerItem className="py-9 md:px-10 md:py-12 md:first:pl-0">
              <p className="font-display text-6xl tracking-[-0.05em] text-[#2d6b55]">
                <AnimatedCounter value={30} suffix="+" />
              </p>
              <p className="mt-3 text-sm font-medium text-[#52685f]">
                years of UK energy consultancy since 1994
              </p>
            </StaggerItem>
            <StaggerItem className="py-9 md:px-10 md:py-12">
              <p className="font-display text-6xl tracking-[-0.05em] text-[#2d6b55]">
                <AnimatedCounter value={100} suffix="%" />
              </p>
              <p className="mt-3 text-sm font-medium text-[#52685f]">
                independent, hardware-agnostic recommendations
              </p>
            </StaggerItem>
            <StaggerItem className="py-9 md:px-10 md:py-12">
              <p className="font-display text-6xl tracking-[-0.05em] text-[#2d6b55]">1:1</p>
              <p className="mt-3 text-sm font-medium text-[#52685f]">
                direct Chartered Energy Engineer delivery
              </p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Latest Insights Preview */}
      <section className="bg-[#eaf0e6]/65 px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Insights & briefings</p>
              <h2 className="font-display mt-4 text-4xl leading-[1.05] tracking-[-0.04em] md:text-6xl">
                Latest from our blog.
              </h2>
            </div>
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#17342b]"
            >
              <span>Read all articles</span>
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
            {featuredInsights.map((post) => (
              <StaggerItem key={post.slug}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-[26px] border border-[#17342b]/10 bg-[#f8faf5] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(16,40,32,0.1)]"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-[#eaf0e6] px-3 py-1 font-semibold text-[#2d6b55]">
                      {post.category}
                    </span>
                    <span className="text-[#7e9589]">{post.readTime}</span>
                  </div>
                  <h3 className="font-display mt-6 text-2xl leading-snug tracking-[-0.025em] transition-colors group-hover:text-[#2d6b55]">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#52685f]">{post.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#17342b]">
                    Read briefing
                    <Icon
                      name="arrow"
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Conversion CTA */}
      <section className="px-4 py-12 md:px-6">
        <Reveal>
          <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[32px] bg-[#c9f66f] px-6 py-20 text-center text-[#17342b] md:px-12 md:py-24">
            <div className="absolute -left-20 -top-32 h-80 w-80 rounded-full border border-[#17342b]/15" />
            <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-[#17342b]/15" />
            <p className="text-xs font-bold uppercase tracking-[0.18em]">Let's move forward</p>
            <h2 className="font-display relative mx-auto mt-5 max-w-4xl text-5xl leading-[0.98] tracking-[-0.05em] md:text-7xl">
              Ready to rethink your energy?
            </h2>
            <p className="relative mx-auto mt-6 max-w-xl leading-7 text-[#325044]">
              Tell us where you are today—or book straight into our calendar for a focused 30-minute
              conversation.
            </p>
            <Link
              to="/contact"
              className="relative mt-9 inline-flex items-center gap-3 rounded-full bg-[#17342b] px-7 py-4 font-semibold text-white transition-transform hover:-translate-y-1"
            >
              <Icon name="calendar" className="h-4 w-4 text-[#c9f66f]" />
              <span>Book a consultation</span>
              <Icon name="arrow" className="h-5 w-5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default HomePage;
