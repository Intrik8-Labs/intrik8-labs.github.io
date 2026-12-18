import Image from "next/image";
import Link from "next/link";

export const github = "https://github.com/Intrik8-Labs";
export const linkedIn = "https://www.linkedin.com/in/jasonrscherer/";

function Wordmark({ reverse = false }: { reverse?: boolean }) {
  return (
    <Link className="wordmark" href="/" aria-label="Intrik8 Labs home">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcSet="/brand/Intrik8-Logo-Reverse.svg" />
        <Image
          src={reverse ? "/brand/Intrik8-Logo-Reverse.svg" : "/brand/Intrik8-Logo.svg"}
          alt="Intrik8 Labs"
          width={212}
          height={52}
        />
      </picture>
    </Link>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2">
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  );
}

export function Header() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="shell header-inner">
        <Wordmark />
        <nav aria-label="Main navigation">
          <Link href="/#products">Products</Link>
          <Link href="/#studio">Studio</Link>
          <Link className="button" href="/#contact">Get in touch</Link>
        </nav>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="shell footer-inner">
        <Wordmark reverse />
        <a className="text-link" href={github}>GitHub <Arrow /></a>
      </div>
    </footer>
  );
}
