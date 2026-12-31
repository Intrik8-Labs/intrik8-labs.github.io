import Image from "next/image";
import Link from "next/link";

import { Header, Footer, Arrow, github, linkedIn } from "./site-chrome";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell">
            <p className="eyebrow">Independent software studio</p>
            <h1 id="hero-title">Software for<br /><em>small teams.</em></h1>
            <p className="intro">
              We’re building tools for document management and configurable business and IT
              operations while keeping control of your data.
            </p>
            <div className="actions">
              <a className="button" href="#products">Explore products <span aria-hidden="true">↓</span></a>
              <a className="text-link" href={github}>Follow on GitHub <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="shell section" id="products" aria-labelledby="products-title">
          <p className="eyebrow">Products</p>
          <h2 id="products-title">What we’re building</h2>
          <div className="product-grid">
            <article>
              <div className="product-heading">
                <div className="product-icon">
                  <Image src="/brand/skald.webp" alt="" width={660} height={220} />
                </div>
                <h3>Skald</h3>
                <span>In design</span>
              </div>
              <p>Which version did your team approve? Skald will help you draft documents
                from templates, collect reviews and keep a history of every revision.</p>
              <p>Our first goal is a self-hosted pilot where you can export the approved
                document as a PDF or Word file.</p>
              <Link className="text-link" href="/skald">Explore Skald <span aria-hidden="true">→</span></Link>
            </article>
            <article>
              <div className="product-heading">
                <div className="product-icon">
                  <Image src="/brand/yggdrasil.webp" alt="" width={660} height={220} />
                </div>
                <h3>Yggdrasil</h3>
                <span>In planning</span>
              </div>
              <p>Yggdrasil is our planned modular business and IT operations platform. Start with
                the capabilities you need and expand as your organization grows.</p>
              <p>Our first milestone is computer inventory. Future editions will offer configurable
                combinations of plugins on the same platform.</p>
              <Link className="text-link" href="/yggdrasil">Explore Yggdrasil <span aria-hidden="true">→</span></Link>
            </article>
          </div>
        </section>

        <div className="knot shell" aria-hidden="true">
          <svg width="104" height="28" viewBox="0 0 104 28" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M0 14h16L28 2l24 24L76 2l12 12h16M16 14l12 12L52 2l24 24 12-12M28 14l12-12 24 24 12-12L64 2 40 26Z" />
          </svg>
        </div>

        <section className="studio" id="studio" aria-labelledby="studio-title">
          <div className="shell section split">
            <div>
              <p className="eyebrow">The studio</p>
              <h2 id="studio-title">Built in Las Vegas.</h2>
            </div>
            <div>
              <p>I’m Jason Scherer, a software engineer and the founder of Intrik8 Labs.
                I started the studio to build the kinds of tools I wanted to use myself,
                starting with keeping track of my own computers and homelab.</p>
              <p>For a small team, keeping control of your data means being able to run
                the software yourself, take your records with you and restore them when
                something breaks. Those are priorities for both projects.</p>
            </div>
          </div>
        </section>

        <section className="shell section split" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2 id="contact-title">Let’s talk.</h2>
          </div>
          <div>
            <p>How do you track approvals or keep tabs on equipment today?
              I’d like to hear where your team gets stuck.</p>
            <a className="button" href={linkedIn}>Connect with Jason on LinkedIn <Arrow /></a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
