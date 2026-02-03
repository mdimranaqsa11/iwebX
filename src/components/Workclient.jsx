import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import LetsTalkCTA from "@/components/LetsTalkCTA";
import WhyWorkWithUs from "@/components/WhyWorkWithUs";
import React from "react";
import NavigationWhite from "@/components/Navigation2";

export default function WorkClient() {
  return (
    <>
      <NavigationWhite />
      <ProjectCard />
      <WhyWorkWithUs />
      <LetsTalkCTA />
      <Footer />
    </>
  );
}
