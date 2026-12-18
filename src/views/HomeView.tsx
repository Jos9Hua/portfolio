import Link from "next/link";
import { ApprovalExample } from "@/components/ApprovalExample";
import { HeroVisual } from "@/components/HeroVisual";
import { RotatingTitle } from "@/components/RotatingTitle";
import { getContent } from "@/content";
import type { TextBlock } from "@/content/types";
import { routes } from "@/lib/routes";
import type { Lang } from "@/lib/site";

const Row = ({ title, text }: TextBlock) => (
  <div className="row">
    <h3>{title}</h3>
    <p>{text}</p>
  </div>
);

export function HomeView({ lang }: { lang: Lang }) {
  const { hero, example, control, fit, tasks, data, solutions, contact } = getContent(lang).home;
  const contactHref = routes.contact[lang];

  return (
    <>
      <section className="hero" id="agent">
        <div className="wrap">
          <div>
            <RotatingTitle lead={hero.titleLead} words={hero.titleWords} full={hero.titleFull} />
            <p className="lead">{hero.intro}</p>
            <Link className="button button-main" href={contactHref}>{hero.cta}</Link>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="section control" id="controle">
        <div className="wrap">
          <div className="control-intro">
            <div>
              <h2>{control.title}</h2>
              <p className="lead">{control.intro}</p>
            </div>
            <ApprovalExample copy={example} />
          </div>
          <ol className="parts">
            {control.parts.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section fit" id="fonctionnement">
        <div className="wrap split">
          <h2>{fit.title}</h2>
          <div className="form-rows">
            {fit.rows.map((row) => <Row key={row.title} {...row} />)}
            <div className="row" id="integrations">
              <h3>{fit.toolsTitle}</h3>
              <ul className="tools">
                {fit.tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section tasks">
        <div className="wrap">
          <h2>{tasks.title}</h2>
          <ul className="task-list">
            {tasks.items.map((task) => <li key={task}>{task}</li>)}
          </ul>
        </div>
      </section>

      <section className="section data" id="donnees">
        <div className="wrap">
          <h2>{data.title}</h2>
          <p className="statement">{data.text}</p>
        </div>
      </section>

      <section className="section solutions" id="solutions">
        <div className="wrap split">
          <h2>{solutions.title}</h2>
          <div>{solutions.rows.map((row) => <Row key={row.title} {...row} />)}</div>
        </div>
      </section>

      <section className="section closing" id="contact">
        <div className="wrap">
          <div>
            <h2>{contact.title}</h2>
            <p>{contact.text}</p>
          </div>
          <Link className="button" href={contactHref}>{contact.cta}</Link>
        </div>
      </section>
    </>
  );
}
