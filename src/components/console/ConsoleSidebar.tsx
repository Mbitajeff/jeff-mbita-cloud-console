"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { remember, unlock } from "@/lib/achievements";
import { consoleExternal, consoleGroups, consoleViews } from "@/lib/consoleNav";
import styles from "./ConsoleSidebar.module.css";

function NavIcon({ d }: { d: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
      <path d={d} />
    </svg>
  );
}

export function ConsoleSidebar() {
  const pathname = usePathname();

  // Explorer: unlocked after visiting every Console page.
  useEffect(() => {
    const views = Object.values(consoleViews).map((v) => v.href);
    if (!views.includes(pathname as (typeof views)[number])) return;
    if (remember("console-views", pathname) >= views.length) unlock("explorer");
  }, [pathname]);

  return (
    <nav aria-label="Console" className={`glass-layer ${styles.sidebar}`}>
      <div className={styles.inner}>
        {consoleGroups.map((group) => (
          <div key={group.label} className={styles.group}>
            <span className={styles.label}>{group.label}</span>
            {group.views.map((id) => {
              const view = consoleViews[id];
              return (
                <Link
                  key={id}
                  href={view.href}
                  className={styles.link}
                  aria-current={pathname === view.href ? "page" : undefined}
                >
                  <NavIcon d={view.icon} />
                  {view.label}
                </Link>
              );
            })}
          </div>
        ))}
        <div className={`${styles.group} ${styles.external}`}>
          <span className={styles.label}>External</span>
          {consoleExternal.map((link) => (
            <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
              <span className={styles.mark} aria-hidden="true">
                {link.mark}
              </span>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
