import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Newspaper, BookOpen, Gauge, Mic, CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FounderSection from "@/components/FounderSection";
import Contact from "@/components/Contact";
import LeadForm from "@/components/hub/LeadForm";
import { SECTORS } from "@/data/sectors";
import SectorNews from "@/components/hub/SectorNews";
import { BOOK_CALL_URL, BRIEFING_NAME } from "@/lib/site";

const PILLARS = [
  { icon: Newspaper, label: "All news", href: "/news", text: "What changed this week and why it matters." },
  { icon: BookOpen, label: "Articles and resources", href: "/resources", text: "Free playbooks, guides and checklists." },
  { icon: Gauge, label: "AI Readiness Score", href: "/ai-readiness", text: "Free assessment. Know where you stand." },
  { icon: Mic, label: BRIEFING_NAME, href: "/briefing", text: "Thought leadership from Andy Hall." },
];

const PATHWAY = [
  { step: "1", title: "Prove it", text: "The AI Payback Audit shows what to keep, fix or cut in 10 working days.", href: "/ai-payback-audit" },
  { step: "2", title: "Fix it", text: "We tackle the highest-value fix at one site, with a clear before and after.", href: "/ai-payback-audit" },
  { step: "3", title: "Grow it", text: "What works becomes routine and rolls out across your estate through PULSE.", href: "/pulse" },
];

const HubHome = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Wellness Genius | Independent AI payback audits for gym, spa and hotel operators</title>
      <meta name="description" content="Independent AI and software payback audits for gym, spa and hotel operators. Find out what is earning its keep, what to fix first and what to cut." />
      <link rel="canonical" href="https://wellnessgenius.co.uk/" />
    </Helmet>
    <Header />
    <main className="pt-20 lg:pt-24">
      <section className="container-wide px-4 lg:px-12 pb-8">
        <p className="text-xs font-semibold text-accent mb-2">AI Payback Audit and PULSE</p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight max-w-3xl mb-3">
          Wellness has no shortage of technology. It has a shortage of proof.
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mb-5">
          Independent AI and software payback audits for gym, spa and hotel operators. Find out what is earning its keep, what to fix first and what to cut.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <Button variant="accent" asChild>
            <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
              <CalendarClock size={16} /> Book a discovery call
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/ai-payback-audit">Explore the AI Payback Audit <ArrowRight size={16} /></Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Link to="/ai-payback-audit" className="bg-card border border-border rounded-2xl p-5 hover:border-accent transition-colors">
            <p className="text-xs font-semibold text-accent mb-1">Start here</p>
            <h2 className="text-lg font-semibold mb-2">AI Payback Audit</h2>
            <p className="text-sm text-muted-foreground">
              A 10-working-day independent audit for groups with 3 to 20 sites. See software spend against usage, where revenue leaks, and the top 3 fixes ranked by payback.
            </p>
          </Link>
          <Link to="/pulse" className="bg-card border border-border rounded-2xl p-5 hover:border-accent transition-colors">
            <p className="text-xs font-semibold text-accent mb-1">Then roll it out</p>
            <h2 className="text-lg font-semibold mb-2">PULSE</h2>
            <p className="text-sm text-muted-foreground">
              The framework for turning proven fixes into routine, then scaling them across the estate. The audit is the first step into PULSE.
            </p>
          </Link>
        </div>
      </section>

      <section className="container-wide px-4 lg:px-12 pb-10" aria-labelledby="story">
        <h2 id="story" className="text-xl sm:text-2xl font-semibold mb-4">Why this matters</h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-3xl mb-6">
          Wellness changes lives, and the people running gyms, spas and hotels deserve technology that helps them do it.
          Wellness Genius exists so operators can get plain numbers on what their tech actually returns.
        </p>
        <div className="bg-card border border-border rounded-2xl p-5 mb-6">
          <h3 className="!text-lg font-semibold mb-2">The problem</h3>
          <p className="text-sm text-muted-foreground">
            You are paying for more AI and software than ever. Your team is busy, your suppliers report usage, and nobody can show you what it returned.
            In the Fall 2026 State of Hotel AI survey of 107 hotel leaders, only 14% track KPIs before and after rollout and 35% never measure ROI.
            The h2c Global AI Study 2026 found 91% of hotel chains deploy AI while just 13% measure positive ROI.
          </p>
        </div>
        <h3 className="!text-lg font-semibold mb-3">The pathway</h3>
        <ol className="grid md:grid-cols-3 gap-4">
          {PATHWAY.map((item) => (
            <li key={item.step}>
              <Link to={item.href} className="block h-full bg-card border border-border rounded-xl p-5 hover:border-accent transition-colors">
                <p className="text-xs font-semibold text-accent mb-2">Step {item.step}</p>
                <p className="font-semibold mb-2">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <nav aria-label="Explore" className="container-wide px-4 lg:px-12 pb-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
          {SECTORS.map((s) => (
            <Link key={s.slug} to={`/sectors/${s.slug}`} className="shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-card border border-border hover:border-accent transition-colors">
              {s.name}
            </Link>
          ))}
          <span className="shrink-0 w-px h-6 bg-border mx-1 self-center" aria-hidden="true" />
          {PILLARS.map(({ icon: Icon, label, href }) => (
            <Link key={href} to={href} className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm bg-secondary text-muted-foreground hover:text-foreground transition-colors">
              <Icon size={14} className="text-accent" />{label}
            </Link>
          ))}
        </div>
      </nav>

      <section className="container-wide px-4 lg:px-12">
        <SectorNews name="" heading="Latest news" limit={12} signupAfter={6} signupSource="homepage-inline" />
      </section>

      <section id="briefing" className="pb-16 container-wide px-4 lg:px-12 max-w-3xl scroll-mt-24">
        <LeadForm
          source="homepage"
          title={`Get the free ${BRIEFING_NAME}`}
          description="Weekly wellness, hospitality and AI intelligence. Free. Unsubscribe any time."
          buttonLabel={`Get the ${BRIEFING_NAME}`}
        />
      </section>

      <FounderSection />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default HubHome;
