import type { Metadata } from "next";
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
              <a className="text-link" href="#scope">What’s planned</a>
            </div>
          </div>
          <div aria-hidden="true" className={`product-art ${skald ? "manuscript" : "tree"}`} />
        </section>
        <Workflow steps={steps} example={example} />
        <section className="shell section" id="scope">
          <p className="eyebrow">{name} roadmap</p>
          <h2>{milestone}</h2>
          <div className="goals">
            {goals.map(([title, copy]) => (
              <div key={title}><h3>{title}</h3><p>{copy}</p></div>
            ))}
          </div>
          {!skald && <a className="text-link" href={`${github}/yggdrasil/tree/dev`}>Read the project plans on GitHub <Arrow /></a>}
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
