import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header, Footer, Arrow, github, linkedIn } from "./site-chrome";
import Workflow, { type Step } from "./workflow";
import "./product.css";

export function productMetadata(path: string, title: string, description: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: {
      title, description, url: path, type: "website", siteName: "Intrik8 Labs",
      images: [{ url: path + "-preview.jpg", width: 1200, height: 630, alt: title }],
    },
  };
}

type ProductProps = {
  name: "Skald" | "Yggdrasil";
  status: string;
  headline: string;
  accent: string;
  intro: string;
  example: string;
  steps: Step[];
  milestone: string;
  goals: [string, string][];
  platformVision?: ReactNode;
  vision: string;
  roadmap: {
    stage: "Planned" | "Exploring";
    feature: string;
    benefit: string;
  }[];
  deployment: string;
  hosting: string;
  faqs: [string, string][];
  question: string;
};

export default function Product(props: ProductProps) {
  const { name, status, headline, accent, intro, example, steps, milestone, goals, question } = props;
  const skald = name === "Skald";
  const other = skald ? "Yggdrasil" : "Skald";

  return (
    <>
      <Header />
      <main id="main" className="product-page">
        <section className="shell product-intro">
          <div>
            <div className="product-label">
              <div className="product-icon">
                <Image src={`/brand/${name.toLowerCase()}.webp`} alt="" width={660} height={220} />
              </div>
              <strong>{name}</strong>
              <span>{status}</span>
            </div>
            <h1>{headline} <em>{accent}</em></h1>
            <p>{intro}</p>
            <div className="actions">
              <a className="button" href="#example">Try the example <span aria-hidden="true">↓</span></a>
              <a className="text-link" href={props.platformVision ? "#editions" : "#scope"}>{props.platformVision ? "Explore the editions" : "What’s planned"}</a>
            </div>
          </div>
          <div aria-hidden="true" className={`product-art ${skald ? "manuscript" : "tree"}`} />
        </section>
        <Workflow steps={steps} example={example} />
        <section className="shell section" id="scope">
          <p className="eyebrow">Initial release · {name}</p>
          <h2>{milestone}</h2>
          <div className="roadmap-links">
            {props.platformVision && <a href="#editions">Edition concepts ↓</a>}
            <a href="#roadmap">Future features ↓</a>
            <a href="#deployment">Hosting ↓</a>
            <a href="#faq">FAQ ↓</a>
          </div>
          <div className="goals">
            {goals.map(([title, copy]) => (
              <div key={title}><h3>{title}</h3><p>{copy}</p></div>
            ))}
          </div>
          {!skald && <a className="text-link" href={`${github}/yggdrasil/tree/dev`}>Read the project plans on GitHub <Arrow /></a>}
        </section>
        {props.platformVision}
        <section className="future" id="roadmap">
          <div className="shell section">
            <p className="eyebrow">Where we’re headed</p>
            <h2>{props.vision}</h2>
            <p className="roadmap-note">
              Planned features are our priorities after the first milestone.
              We’re still deciding which ideas marked Exploring to pursue.
            </p>
            <dl className="roadmap">
              {props.roadmap.map(({ stage, feature, benefit }) => (
                <div key={feature}>
                  <dt><span className="stage">{stage}</span>{feature}</dt>
                  <dd>{benefit}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section className="shell section split deployment" id="deployment">
          <div>
            <p className="eyebrow">Deployment options</p>
            <h2>Self-hosting first</h2>
          </div>
          <div>
            <p>{props.deployment}</p>
            <p>{props.hosting}</p>
          </div>
        </section>
        <section className="shell section split faq" id="faq">
          <h2>Common questions</h2>
          <div>
            {props.faqs.map(([prompt, answer]) => (
              <details key={prompt}>
                <summary>{prompt}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="studio">
          <div className="shell section split">
            <h2>{question}</h2>
            <div>
              <p>{name} is {status.toLowerCase()}. Tell Jason how your team handles this today
                and what you’d like to see in the first version.</p>
              <a className="text-link" href={linkedIn}>Talk with Jason on LinkedIn <Arrow /></a>
            </div>
          </div>
        </section>
        <div className="shell product-links">
          <Link href="/#products">← All products</Link>
          <Link href={`/${other.toLowerCase()}`}>Explore {other} →</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
