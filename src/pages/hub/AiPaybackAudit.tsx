import { Link } from "react-router-dom";
import { ArrowRight, CalendarClock, Check } from "lucide-react";
import HubLayout from "@/components/hub/HubLayout";
import { Button } from "@/components/ui/button";
import { BOOK_CALL_URL } from "@/lib/site";

const COVERED = [
  {
    title: "Software spend vs usage",
    text: "Every booking, CRM, enquiry, marketing and AI tool listed by annual cost, owner and active use, so you can see what is paid for and what is actually used.",
  },
  {
    title: "Where revenue leaks",
    text: "An end-to-end trace of how enquiries move from first contact to booking or join, plus 4 to 6 short staff interviews of 30 minutes each.",
  },
  {
    title: "Keep, Fix or Cut",
    text: "Every tool scored on extra profit and actual cost removed against total cost, with every figure labelled as measured, estimated or unknown.",
  },
  {
    title: "Ranked top 3 fixes",
    text: "The three fixes with the strongest payback, presented on one page in a 60-minute leadership session. Totals only. No member personal data required.",
  },
];

const PATHWAY = [
  {
    step: "1",
    title: "Prove it",
    text: "The AI Payback Audit shows what to keep, fix or cut in 10 working days.",
  },
  {
    step: "2",
    title: "Fix it",
    text: "We tackle the highest-value fix at one site, with a clear before and after.",
  },
  {
    step: "3",
    title: "Grow it",
    text: "What works becomes routine and rolls out across your estate through PULSE.",
  },
];

const STATS = [
  {
    value: "$7.5tn",
    text: "Wellness economy in 2025, forecast to reach $8.2tn by the end of 2026.",
    source: "Global Wellness Institute, Global Wellness Economy Monitor 2026",
  },
  {
    value: "40%",
    text: "Of consumers feel current wellness offerings fall short in longevity, mental health and mobility.",
    source: "McKinsey, Future of Wellness 2027",
  },
  {
    value: "14%",
    text: "Of hotel leaders track KPIs before and after an AI rollout. 35% never measure ROI. 90% saw time savings, and only 24% saw overall payback.",
    source: "Fall 2026 State of Hotel AI survey, n=107 hotel leaders",
  },
  {
    value: "13%",
    text: "Of hotel chains measure positive ROI from AI, while 91% are deploying it.",
    source: "h2c Global AI Study 2026",
  },
];

const AiPaybackAudit = () => (
  <HubLayout
    title="AI Payback Audit"
    description="An independent 10-working-day audit for multi-site gym, spa and hotel operators. See what to keep, fix or cut, then take the first step into PULSE."
  >
    <div className="container-wide px-4 lg:px-12 max-w-5xl">
      <section className="mb-10">
        <p className="text-xs font-semibold text-accent mb-1">First step into PULSE</p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3">The AI Payback Audit</h1>
        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mb-5">
          An independent 10-working-day audit for multi-site gym, spa and hotel operators, typically 3 to 20 sites.
          Fixed fee, scoped on a short call. Find out which AI and software tools are earning their keep, what to fix first, and what to cut.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="accent" asChild>
            <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
              <CalendarClock size={16} /> Book a scoping call
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/pulse">See how PULSE works <ArrowRight size={16} /></Link>
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-5">Led by Andy Hall, BSc, EMBA. Independent advice with no software commission.</p>
      </section>

      <section className="mb-12" aria-labelledby="problem">
        <h2 id="problem" className="text-xl sm:text-2xl font-semibold mb-3">The problem to solve</h2>
        <p className="text-base text-muted-foreground max-w-3xl">
          You are paying for more AI and software than ever. Your team is busy, your suppliers report usage, and nobody can show you what it returned.
        </p>
      </section>

      <section className="mb-12" aria-labelledby="pathway">
        <h2 id="pathway" className="text-xl sm:text-2xl font-semibold mb-4">Pathway to success</h2>
        <ol className="grid md:grid-cols-3 gap-4">
          {PATHWAY.map((item) => (
            <li key={item.step} className="bg-card border border-border rounded-xl p-5">
              <p className="text-xs font-semibold text-accent mb-2">Step {item.step}</p>
              <h3 className="!text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-12" aria-labelledby="covers">
        <h2 id="covers" className="text-xl sm:text-2xl font-semibold mb-2">What the 10 working days cover</h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-3xl">
          Built for gym, spa and hotel groups buying AI and software faster than they can prove payback.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {COVERED.map((item) => (
            <div key={item.title} className="bg-card border border-border rounded-xl p-5">
              <h3 className="!text-base font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12" aria-labelledby="evidence">
        <h2 id="evidence" className="text-xl sm:text-2xl font-semibold mb-4">Why proof matters now</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {STATS.map((stat) => (
            <figure key={stat.source} className="bg-card border border-border rounded-xl p-5">
              <p className="text-2xl font-bold text-accent mb-2">{stat.value}</p>
              <blockquote className="text-sm text-foreground mb-3">{stat.text}</blockquote>
              <figcaption className="text-xs text-muted-foreground">{stat.source}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mb-12" aria-labelledby="pulse">
        <h2 id="pulse" className="text-xl sm:text-2xl font-semibold mb-3">How the audit connects to PULSE</h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-3xl mb-4">
          The audit is the first step into PULSE, the framework for turning proven fixes into repeatable site-wide performance.
          Start with proof, then use PULSE to lock in what works and roll it out.
        </p>
        <Button variant="outline" asChild>
          <Link to="/pulse">Read the PULSE method <ArrowRight size={16} /></Link>
        </Button>
      </section>

      <section className="mb-12 bg-card border border-border rounded-2xl p-5 sm:p-6" aria-labelledby="independence">
        <h2 id="independence" className="text-xl sm:text-2xl font-semibold mb-3">Independent advice</h2>
        <ul className="space-y-2">
          {[
            "Independent advice with no software commission.",
            "The 10 working days start once the agreed sponsor, finance spend export, site enquiry totals and interview slots are in place.",
            "If you want help implementing the top fixes and tracking payback, the next step is PULSE.",
          ].map((line) => (
            <li key={line} className="flex gap-2 text-sm">
              <Check size={16} className="text-accent shrink-0 mt-0.5" />
              {line}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-3">Book a scoping call</h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
          A short call is enough to confirm fit, scope and the totals we need to start. Fee and scope are confirmed on that call.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="accent" asChild>
            <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
              <CalendarClock size={16} /> Book a scoping call
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/pulse">Explore PULSE</Link>
          </Button>
        </div>
      </section>
    </div>
  </HubLayout>
);

export default AiPaybackAudit;
