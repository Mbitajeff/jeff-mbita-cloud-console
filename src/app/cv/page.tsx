import type { Metadata } from "next";
import { ExperienceHeader } from "@/components/ExperienceHeader";
import { Certifications } from "@/components/cv/Certifications";
import { Contact } from "@/components/cv/Contact";
import { CvNav } from "@/components/cv/CvNav";
import { Education } from "@/components/cv/Education";
import { Experience } from "@/components/cv/Experience";
import { Profile } from "@/components/cv/Profile";
import { Projects } from "@/components/cv/Projects";
import { Skills } from "@/components/cv/Skills";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Classic CV | Jeff Mbita",
  description: "Experience, certifications, skills and projects on one page.",
};

export default function CvPage() {
  return (
    <>
      <ExperienceHeader name="Classic CV">
        <CvNav />
      </ExperienceHeader>
      <main id="main" className={styles.main}>
        <Profile />
        <Experience />
        <Education />
        <Certifications />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
