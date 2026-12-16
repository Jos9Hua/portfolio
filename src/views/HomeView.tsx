import Link from "next/link";
import { Card } from "@/components/Card";
import { getContent } from "@/content";
import { routes } from "@/lib/routes";
import type { Lang } from "@/lib/site";

// Section backgrounds alternate white and grey automatically (see globals.css).
export function HomeView({ lang }: { lang: Lang }) {
  const { hero, how, control, integrations, data, solutions, contact } = getContent(lang).home;
  const contactHref = routes.contact[lang];

  return (
    <>
      <section className="hero" id="agent" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="hero-mark" aria-hidden="true" />
          <h1 id="hero-title">{hero.titleStart} <span>{hero.titleAccent}</span></h1>
          <p className="intro">{hero.intro}</p>
          <ul className="hero-tasks" aria-label={hero.tasksLabel}>
            {hero.tasks.map((task) => <li key={task}>{task}</li>)}
          </ul>
          <Link className="button" href={contactHref}>{hero.cta}</Link>
          <a className="hero-more" href="#fonctionnement">
            {hero.more} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section id="fonctionnement">
        <div className="wrap">
          <h2>{how.title}</h2>
          <div className="grid">
            {how.cards.map((card) => <Card key={card.title} {...card} />)}
          </div>
        </div>
      </section>

      <section id="controle">
        <div className="wrap">
          <h2>{control.title}</h2>
          <p>{control.intro}</p>
          <ol className="grid steps">
            {control.steps.map((step) => <Card key={step.title} as="li" {...step} />)}
            <Card as="li" approval {...control.approval} />
          </ol>
        </div>
      </section>

      <section id="integrations">
        <div className="wrap">
          <h2>{integrations.title}</h2>
          <ul className="tools">
            {integrations.tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        </div>
      </section>

      <section id="donnees">
        <div className="wrap">
          <h2>{data.title}</h2>
          <p className="intro">{data.text}</p>
        </div>
      </section>

      <section id="solutions">
        <div className="wrap">
          <h2>{solutions.title}</h2>
          <div className="grid">
            {solutions.cards.map((card) => <Card key={card.title} {...card} />)}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap contact">
          <h2>{contact.title}</h2>
          <p>{contact.text}</p>
          <Link className="button" href={contactHref}>{contact.cta}</Link>
        </div>
      </section>
    </>
  );
}
