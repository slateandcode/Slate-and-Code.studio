import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PiArrowDown } from "react-icons/pi";
import { MaskReveal } from "@/components/reveal";
import { OG_IMAGE, SITE_NAME } from "@/lib/site";

/*
  Swift Unlimited's website rebuild proposal, unlisted. The words are the
  PDF's (public/proposals/swift-unlimited-proposal.pdf), word for word and in
  the same order, set as one readable column. Nothing on the site links here,
  sitemap.ts leaves it out, and the page and the PDF both carry noindex
  (metadata below, plus the X-Robots-Tag header in next.config.ts).
*/

const TITLE = "Swift Unlimited: Website Rebuild Proposal | Slate & Code";
const PATH = "/proposals/swift";
const PDF = "/proposals/swift-unlimited-proposal.pdf";

const DESCRIPTION =
  "The new swiftorg.co.uk carries the homepage mockup’s look across the whole site and cuts it from around 60 standalone pages to 22 core pages, so customers find what they need in fewer clicks.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  /* googleBot is set explicitly because the root layout sets it to index */
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  /* set in full: Next replaces these wholesale rather than merging them */
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: PATH,
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

/* ---------------------------------------------------------------------------
   Content
--------------------------------------------------------------------------- */

const GARDEN_ROOMS: [string, string, string][] = [
  ["Garden Rooms", "Overview", "Uses overview"],
  ["Garden Offices", "Dedicated", "Garden office"],
  ["Garden Gyms", "Dedicated", "Garden gym"],
  ["Granny Annexes", "Dedicated", "Granny annexe"],
  ["Multipurpose Garden Rooms", "Dedicated", "Multipurpose garden rooms (2 duplicate pages)"],
  [
    "Entertainment & Leisure",
    "Combines 8",
    "Games room, gaming room, snooker room, cinema room, entertainment room, garden bar, man cave, golf simulator room",
  ],
  ["Wellness, Spa & Pool", "Combines 3", "Wellness space, treatment room, pool & spa room"],
  [
    "Studios & Workshops",
    "Combines 8",
    "Art studio, photography studio, music room, soundproof studio, garden studio, sewing room, baking studio, workshop",
  ],
  [
    "Family & Living",
    "Combines 6",
    "Family room, playroom, teenager room, reading room, dining room, study room",
  ],
];

const REST_OF_SITE: [string, string][] = [
  ["Home", "Home (built from the approved mockup)"],
  [
    "Design & Build",
    "Design & Build, Design, Service, Materials, Eco, Landscaping, Installation, Warranty, Next Step",
  ],
  ["Prices", "Garden Room Prices, Swift Garden Room Prices"],
  ["Options & Upgrades", "Options and Upgrades (kept as its own page for the full option price list)"],
  ["Projects", "Case Studies and Gallery, with all 53 case studies carried over"],
  ["Extensions", "Our Extensions"],
  ["Commercial", "Commercial (2 duplicate pages)"],
  ["FAQ", "FAQ"],
  ["About", "About, Careers"],
  ["Trusted Partners", "Trusted Partners and the 8 individual partner pages"],
  ["Blog", "Blog, with every post carried over at the same address"],
  ["Contact & Project Planner", "Contact Us, Ask Us, Enquire Now, Project Planner"],
  ["Brochure Download", "Download Our Brochure (kept as its own page, as it captures enquiries)"],
];

const NAVIGATION: [string, string][] = [
  ["Home", "No dropdown"],
  [
    "Garden Rooms",
    "Garden Offices, Garden Gyms, Granny Annexes, Multipurpose Garden Rooms, Entertainment & Leisure, Wellness Spa & Pool, Studios & Workshops, Family & Living, plus a link to your Living Annexe site",
  ],
  ["Design & Build", "Design & Build, Extensions, Commercial, FAQ"],
  ["Projects", "No dropdown: case studies and gallery on one page, filterable by type of room"],
  ["Prices", "Prices, Options & Upgrades"],
  ["About", "About, Trusted Partners, Blog"],
  ["Contact", "A highlighted button leading to Contact & Project Planner"],
];

const ESTIMATE: [string, string, string][] = [
  ["Homepage, built out from the approved mockup", "1", "£400"],
  [
    "Core pages: Garden Rooms overview, Design & Build, Prices, Options & Upgrades, Projects, Extensions, Commercial, FAQ, About, Trusted Partners, Blog, Contact & Project Planner, Brochure Download",
    "13 at £100",
    "£1,300",
  ],
  ["Garden room pages: 4 dedicated, 4 combined", "8 at £50", "£400"],
  [
    "Case study and blog templates, all 53 case studies and every post carried over, plus the 3 campaign landing pages",
    "1",
    "£250",
  ],
  ["Copy merging where pages combine", "1", "£150"],
];

const CHANGED: [string, string, string][] = [
  ["Structure", "Around 60 pages rebuilt as they are", "22 core pages, combined as in the sitemap above"],
  ["Copy", "Not included", "Merging and tightening copy where pages combine"],
  ["Content", "Case studies and blog carried over", "Same, plus the 3 campaign landing pages"],
  ["Platform", "Not set", "Custom build, hosted and maintained by Slate & Code"],
  ["Timescale", "3 to 4 weeks", "About 6 weeks, for the copy work and moving everything off WordPress"],
  ["Price", "£2,650", "£2,500"],
];

const GARDEN_ROOM_PAGES = [
  "Garden Offices",
  "Garden Gyms",
  "Granny Annexes",
  "Multipurpose Garden Rooms",
  "Entertainment & Leisure",
  "Wellness, Spa & Pool",
  "Studios & Workshops",
  "Family & Living",
];

const STAGES = [
  {
    name: "Kick-off",
    when: "Week 1",
    items: ["Sitemap signed off", "Content and photos", "Redirect map drawn up"],
  },
  {
    name: "Design",
    when: "Weeks 2 to 3",
    items: ["Every template designed in the mockup style", "Your feedback round"],
    after: "Your design sign-off",
  },
  {
    name: "Build",
    when: "Weeks 3 to 5",
    items: ["All 22 pages built", "Copy merged", "Case studies and blog moved across"],
    after: "Your final approval",
  },
  {
    name: "Launch",
    when: "Week 6",
    items: ["Tested on every device", "Redirects switched on", "Site goes live"],
    highlight: true,
  },
];

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;
const PDF_NAME = "Swift Unlimited Website Rebuild Proposal.pdf";

/* ---------------------------------------------------------------------------
   Parts
--------------------------------------------------------------------------- */

/* the site's pill call to action (PillButton in PillCTA.tsx), drawn a size
   up and as a plain download link. The arrow points down and drops a
   little on hover, rather than tipping up towards a new page. */
function DownloadButton() {
  return (
    <a
      href={PDF}
      download={PDF_NAME}
      className="group inline-flex items-center gap-[clamp(16px,1.3vw,26px)] rounded-full bg-[var(--fg)] py-[clamp(6px,0.5vw,10px)] pl-[clamp(26px,2.2vw,44px)] pr-[clamp(6px,0.5vw,10px)] text-[length:clamp(18px,1.6vw,30px)] font-medium tracking-[-0.01em] text-[var(--bg)] transition-colors duration-500 hover:bg-accent hover:text-white"
    >
      Download PDF
      <span
        aria-hidden
        className="grid size-[clamp(46px,3.6vw,68px)] place-items-center rounded-full bg-accent text-white transition-[background-color,color,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[3px] group-hover:bg-white group-hover:text-accent"
      >
        <PiArrowDown className="size-[45%]" />
      </span>
    </a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-[clamp(80px,6.5vw,120px)] border-t border-[var(--rule)] py-[clamp(48px,6vw,112px)]"
    >
      <div className="proposal-prose">
        <h2
          id={`${id}-title`}
          className="text-[length:var(--fs-step)] font-medium leading-[1.05] tracking-[-0.02em] text-[var(--fg)]"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Table({
  head,
  rows,
  minWidth,
  total,
  figures = false,
}: {
  head: string[];
  rows: string[][];
  minWidth?: string;
  total?: string[];
  /* the cells after the row heading are short figures that should not wrap */
  figures?: boolean;
}) {
  return (
    <div className={`proposal-table${figures ? " is-figures" : ""}`}>
      {/* the minimum width applies from 640px; below that the rows stack */}
      <table style={minWidth ? ({ "--min": minWidth } as CSSProperties) : undefined}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {r.slice(1).map((c, i) => (
                <td key={i} data-label={head[i + 1]}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
          {total && (
            <tr className="is-total">
              <th scope="row">{total[0]}</th>
              {total.slice(1).map((c, i) => (
                <td key={i} data-label={head[i + 1]}>
                  {c}
                </td>
              ))}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function FigureHead({ title, sub, aside }: { title: string; sub: string; aside?: ReactNode }) {
  return (
    <div className="flex flex-col gap-[1.1em] sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p className="font-medium text-[var(--fg)]">{title}</p>
        <p className="mt-[0.2em] text-[var(--fg-70)]">{sub}</p>
      </div>
      {aside}
    </div>
  );
}

function Node({ depth, children }: { depth: 1 | 2 | 3 | 4; children: ReactNode }) {
  return <span className={`sm-node sm-d${depth}`}>{children}</span>;
}

function TemplateNode({
  depth,
  title,
  sub,
  pages,
}: {
  depth: 3 | 4;
  title: string;
  sub: string;
  pages?: string[];
}) {
  return (
    <div className={`sm-node sm-d${depth} is-template`}>
      {title}
      <span className="sm-sub">{sub}</span>
      {pages && (
        <ul className="sm-pages">
          {pages.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* a section with plain child pages, the common case in the tree */
function Branch({ name, pages }: { name: string; pages: string[] }) {
  return (
    <li>
      <Node depth={2}>{name}</Node>
      <ul className="sm-branch">
        {pages.map((p) => (
          <li key={p}>
            <Node depth={3}>{p}</Node>
          </li>
        ))}
      </ul>
    </li>
  );
}

function Sitemap() {
  return (
    <figure className="proposal-wide">
      <div className="proposal-figure">
        <FigureHead
          title="22 pages under 6 menu sections"
          sub="Proposed sitemap for swiftorg.co.uk"
          aside={
            <div className="flex items-start gap-[0.7em]">
              <span
                aria-hidden
                className="mt-[0.15em] block size-[1.1em] flex-none rounded-[3px] border border-[var(--color-accent)] bg-[var(--surface-hi)]"
              />
              <div>
                <p className="text-[var(--fg)]">Template page</p>
                <p className="text-[var(--fg-70)]">one design, many pages</p>
              </div>
            </div>
          }
        />

        <ul className="sm-tree mt-[clamp(24px,2.6vw,44px)]" aria-label="Proposed sitemap">
          <li>
            <Node depth={1}>Home</Node>
            <ul className="sm-branch">
              <li>
                <Node depth={2}>Garden Rooms</Node>
                <ul className="sm-branch">
                  <li>
                    <TemplateNode
                      depth={3}
                      title="Garden room pages"
                      sub="8 pages, one template"
                      pages={GARDEN_ROOM_PAGES}
                    />
                  </li>
                </ul>
              </li>
              <Branch name="Design & Build" pages={["Extensions", "Commercial", "FAQ"]} />
              <li>
                <Node depth={2}>Projects</Node>
                <ul className="sm-branch">
                  <li>
                    <TemplateNode depth={3} title="Case study page" sub="53 projects, one template" />
                  </li>
                </ul>
              </li>
              <Branch name="Prices" pages={["Options & Upgrades"]} />
              <li>
                <Node depth={2}>About</Node>
                <ul className="sm-branch">
                  <li>
                    <Node depth={3}>Trusted Partners</Node>
                  </li>
                  <li>
                    <Node depth={3}>Blog</Node>
                    <ul className="sm-branch">
                      <li>
                        <TemplateNode depth={4} title="Blog post" sub="130 posts, one template" />
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <Branch name="Contact" pages={["Brochure Download"]} />
            </ul>
          </li>
        </ul>
      </div>
    </figure>
  );
}

function Diamond() {
  return <span aria-hidden className="block size-[9px] flex-none rotate-45 bg-[var(--color-accent)]" />;
}

/* the sign-off under the gap after a stage. With four columns and a 1rem
   gap, the gap after column 2 is centred at 50% and the one after column 3
   at 75% plus a quarter of the gap. */
const MARKER_LEFT = ["", "50%", "calc(75% + 0.25rem)"];

function Timeline() {
  return (
    <figure className="proposal-wide">
      <div className="proposal-figure">
        <FigureHead
          title="Live about 6 weeks after go-ahead"
          sub="From go-ahead to launch, with your sign-off at each stage"
        />

        <ol className="mt-[clamp(24px,2.6vw,44px)] grid gap-y-0 lg:grid-cols-4 lg:gap-x-[1rem]">
          {STAGES.map((s) => (
            <li key={s.name} className="flex flex-col">
              <div
                className={`flex-1 rounded-[3px] border p-[1.1em] ${
                  s.highlight
                    ? "border-[var(--color-accent)] bg-[var(--surface-hi)]"
                    : "border-[var(--rule)] bg-[var(--surface)]"
                }`}
              >
                <p className="font-medium text-[var(--fg)]">{s.name}</p>
                <p className="mt-[0.15em] text-[var(--fg-70)]">{s.when}</p>
                <ul className="mt-[0.9em] space-y-[0.3em] text-[var(--fg-70)]">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
              {/* phone: the stages stack, and each sign-off sits between
                  the two stages it divides */}
              {s.after ? (
                <div className="flex items-center gap-[0.8em] py-[0.9em] pl-[1.1em] text-[var(--fg-70)] lg:hidden">
                  <Diamond />
                  {s.after}
                </div>
              ) : (
                <div className="h-[0.9em] lg:hidden" />
              )}
            </li>
          ))}
        </ol>

        {/* desktop: the sign-offs hang under the gaps between stages */}
        <div className="relative hidden h-[4.6em] lg:block" aria-hidden>
          {STAGES.map((s, i) =>
            s.after ? (
              <div
                key={s.name}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
                style={{ left: MARKER_LEFT[i] }}
              >
                <span className="block h-[1.3em] w-px bg-[var(--fg-28)]" />
                <Diamond />
                <span className="mt-[0.7em] whitespace-nowrap text-[var(--fg-70)]">{s.after}</span>
              </div>
            ) : null,
          )}
        </div>
      </div>
    </figure>
  );
}

/* ---------------------------------------------------------------------------
   Page
--------------------------------------------------------------------------- */

export default function SwiftProposalPage() {
  return (
    <main>
      <Navbar />

      <article className="gut pb-[clamp(70px,9vw,190px)]">
        <header className="mx-auto max-w-[46rem] pb-[clamp(48px,6vw,112px)] pt-[clamp(120px,12vw,240px)]">
          <MaskReveal>
            <h1 className="display text-[length:clamp(52px,13vw,92px)] text-[var(--fg)] lg:text-[length:clamp(84px,6.4vw,124px)]">
              Swift Unlimited: Website Rebuild Proposal
            </h1>
          </MaskReveal>
          <p className="mt-[clamp(18px,1.8vw,32px)] text-[length:max(14px,var(--fs-small))] text-[var(--fg-70)]">
            Nov 28, 2026 · Fahad
          </p>
          <div className="mt-[clamp(28px,2.8vw,52px)]">
            <DownloadButton />
          </div>
        </header>

        <Section id="overview" title="Overview">
          <p>
            The new swiftorg.co.uk carries the homepage mockup’s look across the whole site and
            cuts it from around 60 standalone pages to 22 core pages, so customers find what they
            need in fewer clicks.
          </p>
          <p>
            Prepared for Allan and the Swift Unlimited team by Fahad, Slate &amp; Code (
            <a href="https://www.slateandcode.studio/">slateandcode.studio</a>).
          </p>
          <p>This proposal answers the questions from your last message:</p>
          <ul>
            <li>Which uses pages are kept as dedicated pages and which are combined</li>
            <li>A sitemap of the new structure and the final core page count</li>
            <li>A revised estimate for that structure, and whether copy rewriting is included</li>
            <li>The platform, the monthly package, VAT and the timescale</li>
          </ul>
        </Section>

        <Section id="sitemap" title="Sitemap">
          <p>
            The 31 uses pages become 9 (four kept as their own pages, four combined pages and one
            Garden Rooms overview), and the rest of the site, homepage included, goes from around
            30 pages to 13.
          </p>

          <Sitemap />

          <p>
            The four dedicated pages are the uses with the most search demand and the
            highest-value builds. On the combined pages every use keeps its own section and
            heading, so each one can still be found on Google and its old link lands on the right
            spot.
          </p>

          <h3>Garden Rooms: 31 pages to 9</h3>
          <Table head={["New page", "Type", "Replaces"]} rows={GARDEN_ROOMS} minWidth="34rem" />

          <h3>Rest of the site: around 30 pages to 13</h3>
          <Table head={["New page", "Replaces"]} rows={REST_OF_SITE} />

          <p>
            Your three campaign landing pages (the two Garden Room Guide pages and the planning
            page) stay live and unlisted, restyled to match. The enquiry thank-you page and the
            mailing preferences page (used by your email unsubscribe links) are kept. Leftover
            pages such as a form template and a submissions page are retired and redirected.
          </p>

          <h3>Navigation: 11 menu items to 7</h3>
          <p>
            The main menu drops from 11 items (5 with dropdowns) to 7, with Home kept as its own
            menu item, and every page is reachable within two clicks.
          </p>
          <Table head={["Menu item", "Dropdown"]} rows={NAVIGATION} />
          <p>
            The footer lists every page, including Brochure Download, so nothing depends on the
            menu alone. The homepage also links straight into the garden room pages, Projects and
            the project planner from its own sections.
          </p>
          <p>
            Source:{" "}
            <a href="https://swiftorg.co.uk/wp-sitemap-posts-page-1.xml" {...EXTERNAL}>
              swiftorg.co.uk page sitemap
            </a>
            , checked 28 November 2026.
          </p>
        </Section>

        <Section id="whats-included" title="What's included">
          <p>
            Everything needed to take the site from today’s structure to the new one is in the
            estimate, including merging the copy where pages combine.
          </p>
          <ul>
            <li>
              <strong>Design</strong> of every page and template in the style of the approved
              homepage mockup, desktop and mobile.
            </li>
            <li>
              <strong>Build</strong> of the 22 core pages, the case study and blog post templates,
              and the three campaign landing pages.
            </li>
            <li>
              <strong>Copy merging.</strong> Where pages combine, your existing copy is edited down
              into one clear page: duplicates removed, sections reordered, headings written for
              each use. This is editing your content, not writing new copy from scratch.
            </li>
            <li>
              <strong>Content migration.</strong> All 53 case studies and every blog post carried
              over with their photos, keeping the same web addresses for the blog.
            </li>
            <li>
              <strong>Redirects and SEO.</strong> Every retired page address is redirected to its
              new home, so links from Google, Houzz and the Garden Room Guide keep working. Page
              titles and descriptions are carried over or improved.
            </li>
            <li>
              <strong>Forms.</strong> The contact form, project planner and call-back requests
              rebuilt and tested, sending enquiries to your existing inbox.
            </li>
            <li>
              <strong>Downloads.</strong> The brochure, technical guide, planning guide and gym
              guide PDFs stay available.
            </li>
            <li>
              <strong>Analytics.</strong> Google Analytics and Tag Manager carried over, so your
              reporting continues without a gap.
            </li>
            <li>
              <strong>Launch.</strong> Testing on phones, tablets and desktop before go-live, then
              the switch-over with no downtime.
            </li>
          </ul>
          <p>
            Not included: the separate Living Annexe site (granny-annex.co.uk), new photography,
            and copy for any extra pages added beyond this sitemap. Each can be quoted separately.
          </p>
        </Section>

        <Section id="platform-and-hosting" title="Platform and hosting">
          <p>
            The new site moves off WordPress to a custom-built site, hosted and looked after by
            Slate &amp; Code, so your team never has to deal with plugins, updates or the backend.
          </p>
          <p>
            <strong>Why not WordPress:</strong>
          </p>
          <ul>
            <li>
              <strong>Faster.</strong> Pages load quicker, which helps both visitors and Google
              rankings, especially on mobile.
            </li>
            <li>
              <strong>Safer.</strong> No plugins to update or break, which is how most WordPress
              sites get hacked.
            </li>
            <li>
              <strong>Built to the design.</strong> Every page matches the mockup exactly, rather
              than being squeezed into a theme.
            </li>
          </ul>
          <p>
            <strong>How updates work:</strong> you send new blog posts, projects or photos by
            email, and they go live within 2 working days. No logins or training needed on your
            side.
          </p>
          <p>
            <strong>The monthly package is £39 a month and covers:</strong>
          </p>
          <ul>
            <li>Hosting, SSL certificate and daily backups</li>
            <li>Security monitoring and technical updates</li>
            <li>
              Up to 4 new blog posts or projects added each month (you currently publish around 1
              to 2 a month)
            </li>
            <li>
              Up to an hour of small changes each month, such as text edits, new photos or price
              updates
            </li>
          </ul>
          <p>
            Because Slate &amp; Code hosts and runs the site, the monthly package is what keeps it
            online. It replaces what you pay now for WordPress hosting and maintenance. Your domain
            stays registered in your name, and if you ever move on, you get a full copy of the
            site.
          </p>
        </Section>

        <Section id="investment" title="Investment">
          <p>
            The revised estimate for the new structure is £2,500, with copy merging now included,
            plus £39 a month once the site is live.
          </p>
          <Table
            head={["Item", "Quantity", "Price"]}
            rows={ESTIMATE}
            minWidth="32rem"
            total={["Total", "", "£2,500"]}
            figures
          />
          <ul>
            <li>
              <strong>Monthly package:</strong> £39 a month from launch (see Platform and hosting).
            </li>
            <li>
              <strong>VAT:</strong> none is added. Slate &amp; Code is a UAE-registered business,
              so the prices are as quoted.
            </li>
            <li>
              <strong>Payment:</strong> 50% to start, the remaining 50% once the site is live and
              you’re happy with it.
            </li>
            <li>
              <strong>Validity:</strong> this estimate is valid for 60 days from the date of this
              proposal.
            </li>
          </ul>
          <p>
            <strong>What changed from the first estimate:</strong>
          </p>
          <Table head={["", "First estimate", "Revised"]} rows={CHANGED} minWidth="34rem" />
          <p>
            The page count drops, but the work moves into restructuring and copy, so the total
            comes down to £2,500 with more included.
          </p>
        </Section>

        <Section id="timeline" title="Timeline">
          <p>The site goes live about 6 weeks after go-ahead.</p>

          <Timeline />

          <p>
            Nothing goes into build until you’ve signed off the designs, and nothing goes live
            until you’ve approved the finished site. Your current site stays online the whole
            time, with no downtime at the switch-over.
          </p>
        </Section>

        <Section id="questions-and-next-steps" title="Questions and next steps">
          <p>
            A few answers from your side will lock the plan in, and none of them hold up your
            internal review.
          </p>
          <ol>
            <li>
              Would you move any use between dedicated and combined? For example, Garden Bars or
              Pool Rooms could have their own page if they bring in a lot of enquiries.
            </li>
            <li>Is the “New Swift Bespoke” page still in use, or can it be retired?</li>
            <li>
              Which inbox should enquiries go to, and do you use a CRM or email marketing tool we
              should connect the forms to?
            </li>
            <li>
              Do you have the original, full-size files for your project photos? They make a
              visible difference on the new design.
            </li>
          </ol>
          <p>
            <strong>Next steps:</strong> once you’re happy with the sitemap (or have changes),
            I’ll send a short agreement and the 50% deposit invoice, and we’ll book the kick-off
            week.
          </p>

          <p className="!mt-[clamp(40px,4vw,72px)]">
            <a
              href={PDF}
              download={PDF_NAME}
              className="text-[length:max(14px,var(--fs-small))] !text-[var(--fg-70)] hover:!text-[var(--color-accent)]"
            >
              Download PDF
            </a>
          </p>
        </Section>
      </article>

      <Footer />
    </main>
  );
}
