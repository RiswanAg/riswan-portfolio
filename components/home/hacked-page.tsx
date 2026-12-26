import { ArrowUpRight, LockKeyholeOpen } from "lucide-react";
import Link from "next/link";
import styles from "@/app/hacked.module.css";

export function HackedPage() {
  return (
    <main className={styles.page}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.scanlines} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <header className={styles.topbar}>
        <span className={styles.brand} aria-label="youknowwho">
          YKW<span>_</span>
        </span>
        <p className={styles.connection}>
          <span className={styles.statusDot} aria-hidden="true" />
          SECURE CONNECTION <span className={styles.separator} aria-hidden="true">{"//"}</span>
          <span className={styles.ip}>127.0.0.1</span>
        </p>
      </header>

      <section className={styles.hero} aria-labelledby="hacked-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <LockKeyholeOpen size={15} strokeWidth={1.8} aria-hidden="true" />
            ROOT ACCESS GRANTED
          </p>

          <h1 id="hacked-title" className={styles.title} aria-label="HACKED BY youknowwho.">
            <span className={styles.titleSmall}>HACKED BY</span>
            <span className={styles.glitch} data-text="youknowwho.">
              youknowwho.
            </span>
          </h1>

          <p className={styles.subtitle}>
            (ur oldhousemate) <strong>hihi</strong>
            <span className={styles.cursor} aria-hidden="true" />
          </p>

          <p className={styles.description}>
            Relax, Riswan. Your projects are safe.
            <br />I just borrowed the front door.
          </p>

          <div className={styles.actions}>
            <Link href="/original" className={styles.button}>
              VIEW THE ORIGINAL SITE
              <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <span>no passwords were harmed.</span>
          </div>
        </div>

        <aside className={styles.terminalWrap} aria-label="Hack status terminal">
          <div className={styles.terminalShadow} aria-hidden="true" />
          <div className={styles.terminal}>
            <div className={styles.terminalBar}>
              <div className={styles.windowDots} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>ykw@riswanhamua:~</span>
              <span>bash</span>
            </div>

            <div className={styles.terminalBody}>
              <p className={styles.command}>
                <span>01</span> whoami
              </p>
              <p className={styles.output}>youknowwho {"//"} oldhousemate</p>

              <p className={styles.command}>
                <span>02</span> locate target
              </p>
              <p className={styles.output}>riswanhamua.com [FOUND]</p>

              <p className={styles.command}>
                <span>03</span> ./say-hi.sh
              </p>
              <p className={styles.success}>&gt; landing_page overwritten</p>
              <p className={styles.success}>&gt; original_portfolio backed_up</p>
              <p className={styles.success}>&gt; friendship status: still_ok</p>

              <p className={styles.command}>
                <span>04</span> exit<span className={styles.terminalCursor} aria-hidden="true" />
              </p>
            </div>

            <div className={styles.terminalFooter}>
              <span>
                <i aria-hidden="true" /> ALL SYSTEMS COMPROMISED*
              </span>
              <small>*not really. probably.</small>
            </div>
          </div>
        </aside>
      </section>

      <footer className={styles.footer}>
        <span>RISWANHAMUA.COM</span>
        <span>EST. OLDHOUSEMATE ERA</span>
        <span>2026 {"//"} KUALA LUMPUR</span>
      </footer>
    </main>
  );
}
