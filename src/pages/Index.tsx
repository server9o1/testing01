import { Nav } from "@/components/Nav";
import { SplitIntro } from "@/components/SplitIntro";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { SecurityGuard } from "@/components/SecurityGuard";
import { MatrixBackground } from "@/components/MatrixBackground";

export default function Index() {
  return (
    <main className="grain min-h-screen relative">
      <MatrixBackground />
      <SecurityGuard />
      <div className="relative z-10">
        <Nav />
        <SplitIntro />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}
