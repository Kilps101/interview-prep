import Image from "next/image";
import styles from "@/app/page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/conversation.svg"
          alt="Next.js logo"
          width={100}
          height={100}
          priority
        />
        <div className={styles.intro}>
          <h1>Interview Prep</h1>
          <p>
            Be ready for your next interview with our comprehensive prep
            resources.
          </p>
        </div>
        <div className={styles.ctas}>
          <a className={styles.primary} href="./sign-up" target="_self">
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Create Account{" "}
          </a>
          <a
            className={styles.secondary}
            href="./dashboard"
            target="_self"
            rel="noopener noreferrer"
          >
            Log In{" "}
          </a>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn More{" "}
          </a>
        </div>
      </main>
    </div>
  );
}
