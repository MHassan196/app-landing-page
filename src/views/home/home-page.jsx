import React from "react";
import { MotionConfig } from "framer-motion";
import Nav from "../../components/nav/nav";
import Hero from "../../components/hero/hero";
import Stats from "../../components/stats/stats";
import Features from "../../components/features/features";
import Toolkit from "../../components/toolkit/toolkit";
import Platform from "../../components/platform/platform";
import Testimonials from "../../components/testimonials/testimonials";
import Faq from "../../components/faq/faq";
import Cta from "../../components/cta/cta";
import Footer from "../../components/footer/footer";
import { IconSprite } from "../../components/shared/icons";

function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <IconSprite />
      <Nav />
      <Hero />
      <Stats />
      <Features />
      <Toolkit />
      <Platform />
      <Testimonials />
      <Faq />
      <Cta />
      <Footer />
    </MotionConfig>
  );
}

export default HomePage;
