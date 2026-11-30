import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="flex gap-base">
      <section className="flex flex-col text-xs opacity-65">
        <p>
          This website is an unofficial fan-made project and is <b>not</b> affiliated with, endorsed, sponsored, or
          otherwise associated with Konami Digital Entertainment Co., Ltd., or any of its subsidiaries.
        </p>
        <p>
          Yu-Gi-Oh! and all related names, logos, characters, artwork, card designs, and other associated intellectual
          property are the property of their respective owners, including Konami Digital Entertainment Co., Ltd. This
          website is created for informational, educational, and entertainment purposes only.
        </p>
      </section>
      <nav className="ml-auto flex gap-base">
        <Link href="http://povertycycle.github.io/povertycycle" className="nav__icon" target="_blank">
          <i className="ri-home-4-fill" />
        </Link>
        <Link href="http://github.com/povertycycle/" className="nav__icon" target="_blank">
          <i className="ri-github-fill" />
        </Link>
      </nav>
    </footer>
  );
};
