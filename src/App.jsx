import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  Menu,
  X,
  Moon,
  Sun,
  Copy,
  Check,
  Plus,
  Minus,
  CalendarDays,
  ShoppingBag,
  Flame,
  Mail,
} from "lucide-react";
import { useTheme } from "./lib/theme";
import StudioArt from "./components/StudioArt";
import { profile, contactCards } from "./data/content";

const links = ["Work", "Services", "About", "Contact"];
const repo = profile.githubUrl + "/";
const core = "https://github.com/anshumali19/GlowLang-core";
const services = [
  [
    "Websites & storefronts",
    "A responsive site that helps visitors understand your offer, browse a catalogue and take the next step. I can build product search, shopping carts and enquiry forms.",
  ],
  [
    "Full-stack web apps",
    "Booking systems, customer portals and admin dashboards. I build the interface, APIs and database together, then test the important flows and edge cases.",
  ],
  [
    "Digital product development",
    "Starting with an idea? We’ll choose the first task your users need to complete, prototype it and turn it into a working first release with a handover.",
  ],
];
function Mark() {
  return (
    <a href="#top" className="brand">
      <img alt="" src="./am.svg" width="38" height="38" />
      Anamika<span>.</span>
    </a>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  return (
    <header id="top">
      <div className="wrap bar">
        <Mark />
        <nav id="navigation" className={open ? "open" : ""}>
          {links.map((l) => (
            <a
              key={l}
              onClick={() => setOpen(false)}
              href={"#" + l.toLowerCase()}
            >
              {l}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            type="button"
            className="icon"
            onClick={toggleTheme}
            aria-label="Switch colour theme"
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <a
            className="btn small"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="icon mobile"
            aria-label="Menu"
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="wrap hero">
      <div>
        <div className="available">
          <i /> Available for freelance work
        </div>
        <h1>
          I build websites
          <br /> &amp; <em>digital products.</em>
        </h1>
        <p>
          I’m <strong>Anamika Mukherjee</strong>, a freelance full-stack
          developer. I help founders and small businesses launch online stores,
          booking systems and custom web apps.
        </p>
        <div className="actions">
          <a className="btn" href="#contact">
            Start a project <ArrowUpRight />
          </a>
          <a className="text" href="#work">
            View work <ArrowDown />
          </a>
        </div>
      </div>
      <StudioArt />
    </section>
  );
}
const projects = [
  {
    title: "Luma Studio",
    type: "Booking system",
    icon: CalendarDays,
    url: repo + "luma-studio",
    text: "Clients reserve a session and the studio manages its calendar. If two people try the same slot, only one booking goes through.",
    tech: "Node.js · SQLite",
    extra: [
      "Studio calendar",
      repo + "luma-studio/blob/main/docs/calendar.png",
    ],
  },
  {
    title: "Kestrel",
    type: "E-commerce",
    icon: ShoppingBag,
    url: repo + "Ecommerce",
    text: "A storefront for home goods, audio and apparel. Shoppers can search the collection, preview a product and update their cart without losing their place.",
    tech: "HTML · CSS · JavaScript",
  },
  {
    title: "ColdCraft AI",
    type: "AI writing tool",
    icon: Mail,
    url: repo + "cold-email-generator",
    text: "A writing assistant that turns a few details about a role or referral into a personalised email draft for the user to review.",
    tech: "JavaScript · Node.js · Groq",
  },
  {
    title: "GlowLang Core",
    type: "Developer tools",
    icon: Flame,
    url: core,
    text: "A programming language with readable syntax, a built-in web server and database support. Explore a small HTTP server example to see how it works.",
    tech: "C · SQLite",
    extra: ["Server example", repo + "GlowLang-examples/tree/main/http_server"],
  },
];
function Work() {
  return (
    <section id="work" className="wrap block">
      <div className="label">01 / Portfolio</div>
      <h2>
        Selected <em>work.</em>
      </h2>
      <article className="crm-preview">
        <div>
          <div className="caption">Interactive demo · Sales CRM</div>
          <h3>Pace CRM</h3>
          <p>
            See which clients need a call today. Open a sample proposal, mark it
            won and watch the totals change. Try it without signing in.
          </p>
          <div className="actions">
            <a
              href="https://anamika-codes.github.io/pace-crm/"
              className="btn small"
            >
              Try the CRM <ArrowUpRight />
            </a>
            <a href={repo + "pace-crm"} className="text">
              Source code <ArrowUpRight />
            </a>
          </div>
        </div>
        <a
          href="https://anamika-codes.github.io/pace-crm/"
          aria-label="Open Pace CRM demo"
        >
          <img
            src="./pace-crm.png"
            alt="Pace sales dashboard and sample deals"
            loading="lazy"
          />
        </a>
      </article>
      <div className="projects">
        {projects.map(({ title, type, icon: Icon, url, text, tech, extra }) => (
          <article key={title}>
            <div className="caption">
              <span>
                <Icon />
              </span>
              {type}
            </div>
            <h3>
              <a href={url}>
                {title} <ArrowUpRight />
              </a>
            </h3>
            <p>{text}</p>
            <div className="meta">
              {tech}
              {extra && <a href={extra[1]}>{extra[0]} ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Services() {
  const [active, setActive] = useState(0);
  return (
    <section className="wrap block split" id="services">
      <div>
        <div className="label">02 / Services</div>
        <h2>
          What I can build
          <br />
          <em>for you.</em>
        </h2>
      </div>
      <div>
        {services.map(([name, desc], i) => (
          <div key={name} className="service">
            <button
              aria-expanded={active === i}
              onClick={() => setActive(active === i ? -1 : i)}
            >
              {name}
              {active === i ? <Minus /> : <Plus />}
            </button>
            {active === i && <p>{desc}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
function About() {
  return (
    <section className="wrap block split" id="about">
      <div>
        <div className="label">03 / About me</div>
        <h2>
          Hi, I’m <em>Anamika.</em>
        </h2>
        <div className="actions">
          <a className="text" href="./Resume.pdf">
            Résumé <ArrowUpRight />
          </a>
          <a className="text" href={profile.githubUrl}>
            GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
      <div>
        <p>
          I’m a freelance full-stack developer and computer science student
          based in Prayagraj, India. I work with React, TypeScript, Node.js,
          PostgreSQL and SQLite.
        </p>
        <p>
          I start with a real task, like booking a session or processing an
          order. We’ll map out the steps together, review a working prototype
          and test what happens when things go wrong.
        </p>
      </div>
    </section>
  );
}
function Contact() {
  const [state, setState] = useState("idle");
  const [copied, setCopied] = useState(false);
  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("_subject", "Portfolio enquiry • " + data.get("type"));
    setState("sending");
    try {
      const reply = await fetch("https://formsubmit.co/ajax/" + profile.email, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(15000),
      });
      const result = await reply.json();
      if (!reply.ok || String(result.success) !== "true") throw Error();
      form.reset();
      setState("success");
    } catch {
      setState("error");
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = "mailto:" + profile.email;
    }
  }
  return (
    <section id="contact">
      <div className="wrap block split">
        <div>
          <div className="label">04 / Contact</div>
          <h2>
            Let’s build
            <br />
            <em>your project.</em>
          </h2>
          <p>
            Tell me who it’s for, what it should do and when you’d like to
            launch.
          </p>
          <div className="actions email">
            <a href={"mailto:" + profile.email}>{profile.email}</a>
            <button className="icon" aria-label="Copy email" onClick={copy}>
              {copied ? <Check /> : <Copy />}
            </button>
          </div>
          <div className="actions">
            {contactCards.slice(1).map((c) => (
              <a className="text" key={c.label} href={c.href}>
                {c.label}
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
        <form onSubmit={send}>
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={90}
              placeholder="Your full name"
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              autoComplete="email"
              type="email"
              required
              placeholder="you@company.com"
            />
          </label>
          <label>
            Project type
            <select name="type">
              {services.map(([name]) => (
                <option key={name}>{name}</option>
              ))}
              <option>Other enquiry</option>
            </select>
          </label>
          <label>
            Project details
            <textarea
              name="message"
              required
              minLength={12}
              rows={4}
              placeholder="What would you like to build?"
            />
          </label>
          <button className="btn" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : "Send enquiry"} <ArrowRight />
          </button>
          <span role="status">
            {state === "success" ? (
              "Thanks! Your enquiry was submitted."
            ) : state === "error" ? (
              <>
                I couldn’t confirm submission. Please{" "}
                <a href={"mailto:" + profile.email}>email me directly</a>.
              </>
            ) : (
              "Your details go to Anamika via FormSubmit."
            )}
          </span>
        </form>
      </div>
    </section>
  );
}
export default function App() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <About />
        <Contact />
      </main>
      <footer className="wrap bar">
        <Mark />
        <a className="text" href="#top">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
