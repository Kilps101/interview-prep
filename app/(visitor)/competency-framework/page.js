import Image from "next/image";
import styles from "@/app/page.module.css";
import cvf2024 from "@/app/data/cvf2024.json";

export default function Page() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Competency Framework</h1>

        <section className="values">
          <h2>Values</h2>
          {cvf2024.values.map((value, index) => (
            <div key={index}>
              <h3>{value.name}</h3>
              {value.introduction.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <p>{value.examples.leadIn}</p>
              <ul>
                {value.examples.list.map((example, j) => (
                  <li key={j}>{example}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="competencies">
          <h2>Competencies</h2>
          {cvf2024.competencies.map((competency, index) => (
            <div key={index}>
              <h3>{competency.name}</h3>

              {competency.introduction.map((subsection, i) => (
                <div key={i}>
                  <h4>{subsection.subtitle}</h4>

                  {subsection?.explanation?.map((paragraph, j) => (
                    <p key={j}>{paragraph}</p>
                  ))}
                </div>
              ))}

              {competency.levels.map((level, i) => (
                <div key={i}>
                  <h4>{`Level ${i + 1}`}</h4>
                  <ul>
                    {level.behaviours.map((behaviour, j) => (
                      <li key={j}>{behaviour}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
