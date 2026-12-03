import Image from "next/image";
import styles from "@/src/app/page.module.css";

export default function Page() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/person-add.svg"
          alt="Next.js logo"
          width={100}
          height={100}
          priority
        />
        <div className={styles.intro}>
          <h1>Create Account</h1>
          <p>
            Sign up to get started.
          </p>
        </div>
        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="./"
            target="_self"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Submit{" "}
          </a>
          <a
            className={styles.secondary}
            href="./"
            target="_self"
            rel="noopener noreferrer"
          >
            Cancel{" "}
          </a>
        </div>
      </main>
    </div>
  );
}
