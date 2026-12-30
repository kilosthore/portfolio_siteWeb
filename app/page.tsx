import { Footer } from "@/components/layout/footer";
import { OrbitHero } from "@/components/orbite/orbit-hero";

export default function Home() {
  return (
    <>
      <main id="contenu" tabIndex={-1} className="isolate outline-none">
        <OrbitHero />
      </main>
      <Footer />
    </>
  );
}
