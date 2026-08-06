import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Expertise } from "@/components/expertise";
import { Projects } from "@/components/projects";
import { About } from "@/components/about";
import { Journal } from "@/components/journal";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Expertise />
        <Projects />
        <About />
        <Journal />
      </main>
      <Footer />
    </>
  );
}
