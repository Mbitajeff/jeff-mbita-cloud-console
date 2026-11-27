import { ExperienceHeader } from "@/components/ExperienceHeader";
import { ExperienceCards } from "@/components/landing/ExperienceCards";
import { Hero } from "@/components/landing/Hero";
import styles from "./page.module.css";

export default function LandingPage() {
  return (
    <>
      <ExperienceHeader name="Home" />
      <main id="main" className={styles.main}>
        <Hero />
        <ExperienceCards />
      </main>
    </>
  );
}
