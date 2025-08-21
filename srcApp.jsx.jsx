import { useMemo } from "react";

// =========================
// FARIHA'S PORTFOLIO (FREE)
// One-file React + Tailwind site
// -------------------------
// How to use:
// 1) Click "Download" in the canvas to save this file as `App.jsx` (or keep the name).
// 2) Create a new Vite React project locally (optional but recommended for custom domain):
//    - npm create vite@latest fariha-portfolio -- --template react
//    - cd fariha-portfolio && npm install && npm install -D tailwindcss postcss autoprefixer && npx tailwindcss init -p
//    - In tailwind.config.js set content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"]
//    - In index.css add: @tailwind base; @tailwind components; @tailwind utilities;
//    - Replace src/App.jsx with this file’s contents. Run: npm run dev (to preview)
// 3) FREE hosting options:
//    A) Vercel: push the project to GitHub, then Import to Vercel (auto-build). Share the URL.
//    B) Netlify: push to GitHub and connect, OR drag & drop the build folder after `npm run build`.
//    C) GitHub Pages: use vite-plugin-gh-pages or a simple GH Actions workflow.
// 4) No-code fastest path: use Netlify Drop after `npm run build` -> upload the `dist` folder for a public link.
// 5) Replace any placeholder images/links below with your real ones. Edit the DATA object only.
// =========================

export default function Portfolio() {
  const DATA = useMemo(() => ({
    name: "Fariha Yana",
    title: "Graphic Designer · Brand & UI",
    location: "Toronto, Canada",
    avatar: "https://images.unsplash.com/photo-1531123414780-f742bfaf5866?w=400&q=80&auto=format&fit=crop", // replace with your headshot
    heroBg: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1800&q=80&auto=format&fit=crop", // subtle studio/desk bg
    about: `Graphic designer focused on thoughtful brand systems, social content, and clean UI. I help startups and small businesses look sharp and ship faster. Formerly at Cansoft, BA, and Bardown Hockey.`,
    skills: [
      "Brand Identity",
      "Logo & Packaging",
      "Social Media Kits",
      "Web & UI Design",
      "Figma / XD / PS / AI / ID",
      "Motion Basics",
    ],
    email: "mailto:farihayana1752@gmail.com",
    socials: [
      { label: "Behance", href: "https://www.behance.net/farihayana1752" },
      { label: "LinkedIn", href: "#" }, // add your LinkedIn
      { label: "Dribbble", href: "#" },
      { label: "Instagram", href: "#" },
    ],
    resumeUrl: "./Fariha_Yana_Resume.pdf", // place a PDF in the public root
    projects: [
      {
        title: "Fika Cafe – Brand Identity",
        tag: "Branding · Packaging",
        cover: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80&auto=format&fit=crop",
        summary:
          "Warm Scandinavian-inspired brand with logomark, color system, packaging sleeves, and social templates.",
        links: [
          { label: "Behance Case Study", href: "https://www.behance.net/farihayana1752" },
        ],
      },
      {
        title: "Nord – Skincare System",
        tag: "Branding · Social",
        cover: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&q=80&auto=format&fit=crop",
        summary:
          "Minimal skincare identity with typography-led direction and hero campaign tiles for IG/FB.",
        links: [
          { label: "Behance Gallery", href: "https://www.behance.net/farihayana1752" },
        ],
      },
      {
        title: "Verse – Clothing Label",
        tag: "Branding · E‑com UI",
        cover: "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?w=1200&q=80&auto=format&fit=crop",
        summary:
          "Streetwear identity and a simple product grid UI concept for fast drops and seasonal edits.",
        links: [
          { label: "UI Preview", href: "https://www.behance.net/farihayana1752" },
        ],
      },
      {
        title: "Grocery App UI Kit",
        tag: "Mobile UI",
        cover: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200&q=80&auto=format&fit=crop",
        summary:
          "Reusable mobile kit (cart, product, search, onboarding) designed for speed and clarity.",
        links: [
          { label: "See on Behance", href: "https://www.behance.net/farihayana1752" },
        ],
      },
    ],
    testimonials: [
      {
        quote:
          "Fariha elevated our brand and delivered on a tight timeline—social engagement jumped immediately.",
        author: "Marketing Lead, Cafe Client",
      },
      {
        quote:
          "Clean design, fast revisions, and great communication. We’ll work together again.",
        author: "Founder, D2C Skincare",
      },
    ],
  }), []);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* HERO */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage: `url(${DATA.heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="backdrop-brightness-[.6]">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <nav className="flex items-center justify-between">
              <a href="#home" className="font-semibold tracking-tight text-white">
                {DATA.name}
              </a>
              <div className="hidden gap-6 text-white/90 md:flex">
                <a className="hover:text-white" href="#work">Work</a>
                <a className="hover:text-white" href="#about">About</a>
                <a className="hover:text-white" href="#contact">Contact</a>
                <a
                  className="rounded-full border border-white/30 px-3 py-1 text-sm hover:bg-white hover:text-neutral-900 transition"
                  href={DATA.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Resume
                </a>
              </div>
            </nav>

            <div className="mt-16 grid items-center gap-8 md:grid-cols-[auto,1fr]">
              <img
                src={DATA.avatar}
                alt={DATA.name}
                className="h-32 w-32 rounded-2xl object-cover ring-4 ring-white/60 shadow-xl"
              />
              <div className="text-white">
                <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
                  {DATA.title}
                </h1>
                <p className="mt-4 max-w-2xl text-lg text-white/90">
                  {DATA.about}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {DATA.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur hover:bg-white hover:text-neutral-900 transition shadow-sm"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-2 text-xs text-white/90">
              {DATA.skills.map((sk) => (
                <span key={sk} className="rounded-full bg-white/15 px-3 py-1">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Selected Work</h2>
          <a
            href="https://www.behance.net/farihayana1752"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-neutral-600 hover:text-neutral-900"
          >
            View more on Behance →
          </a>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DATA.projects.map((p) => (
            <article
              key={p.title}
              className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm hover:shadow-md transition"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={p.cover}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[10px] font-medium uppercase tracking-wider">
                  {p.tag}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-800"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">About</h2>
        <p className="mt-4 text-neutral-700">
          I collaborate with founders and marketing teams to develop branding, social content, and web/UI that’s
          consistent and conversion‑minded. Comfortable working async, delivering tidy files and fast iterations.
        </p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-neutral-700">
          <li>Ex‑Cansoft Technologies, BA, Bardown Hockey</li>
          <li>Seneca College · Open to freelance or full‑time</li>
          <li>Tools: Adobe CC (PS, AI, ID), Figma, XD</li>
        </ul>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-6 md:grid-cols-2">
          {DATA.testimonials.map((t, i) => (
            <blockquote
              key={i}
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <p className="text-neutral-800">“{t.quote}”</p>
              <footer className="mt-3 text-sm text-neutral-600">— {t.author}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Let’s work together</h2>
              <p className="mt-3 text-neutral-700">
                Tell me about your project, timeline, and budget. I usually respond within a day.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={DATA.email}
                  className="rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow hover:opacity-90"
                >
                  Email Me
                </a>
                <a
                  href="https://cal.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-neutral-300 px-5 py-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50"
                >
                  Book a Call
                </a>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const name = fd.get("name");
                const email = fd.get("email");
                const message = fd.get("message");
                const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
                const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
                window.location.href = `mailto:farihayana1752@gmail.com?subject=${subject}&body=${body}`;
              }}
              className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm"
            >
              <label className="block text-sm font-medium">Name</label>
              <input
                name="name"
                required
                placeholder="Your name"
                className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-neutral-900"
              />
              <label className="mt-4 block text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-neutral-900"
              />
              <label className="mt-4 block text-sm font-medium">Message</label>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell me a bit about your project…"
                className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-neutral-900"
              />
              <button
                type="submit"
                className="mt-5 w-full rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow hover:opacity-90"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-sm text-neutral-600">
          <span>© {new Date().getFullYear()} {DATA.name}</span>
          <a className="hover:text-neutral-900" href="https://www.behance.net/farihayana1752" target="_blank" rel="noreferrer">Behance</a>
        </div>
      </footer>
    </div>
  );
}
