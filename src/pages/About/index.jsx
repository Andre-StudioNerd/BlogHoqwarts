import styles from "./about.module.css";

export const About = () => {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Sobre nós</h1>

      <p className={styles.text}>
        Bem-vindo à nossa escola de desenvolvimento, inspirada em Hogwarts. Aqui
        transformamos código em magia, explorando criatividade, lógica e
        encantamentos digitais para criar experiências únicas.
      </p>
      <p>Essa é uma rede social exclusiva para os alunos e professores</p>

      <div className={styles.houses}>
        <span>Grifinória — coragem para codar sem medo</span>
        <span>Sonserina — estratégia e eficiência no código</span>
        <span>Corvinal — lógica e conhecimento profundo</span>
        <span>Lufa-Lufa — dedicação e consistência</span>
      </div>

      <div className={styles.quote}>
        “A magia está em transformar ideias simples em algo extraordinário.”
      </div>

      <a href="/" className={styles.link}>
        Voltar para o feed
      </a>
    </main>
  );
};
