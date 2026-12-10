import Hero from "../site/Hero";
import Services from "../site/Services";
import Work from "../site/Work";
import SlidingRows from "../site/SlidingRows";
import About from "../site/About";
import Footer from "../site/Footer";

export default function Home({ ready }) {
  return (
    <>
      <main id="main" tabIndex={-1}>
        <Hero ready={ready} />
        <Services />
        <Work />
        <SlidingRows />
        <About />
      </main>
      <Footer />
    </>
  );
}
