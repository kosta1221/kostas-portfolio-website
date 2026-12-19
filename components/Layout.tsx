import type { PropsWithChildren } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import NavBar from "./NavBar";
import Footer from "./Footer";

export default function Layout({ children }: PropsWithChildren) {
  const { pathname } = useRouter();

  return (
    <div className="container" id="top">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Kosta Kirov" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Kosta Kirov" />
        <meta property="og:image" key="image" content="https://kostak.tech/philosopher.webp" />
        <meta property="og:url" content={`https://kostak.tech${pathname}`} />
        <link rel="canonical" href={`https://kostak.tech${pathname}`} />
      </Head>
      <a className="skip" href="#main">Skip to content</a>
      <NavBar />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
