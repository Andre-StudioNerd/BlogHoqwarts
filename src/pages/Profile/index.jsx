import styles from "./profile.module.css";

export const Profile = () => {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Perfil do aluno</h1>

      <p className={styles.text}>
        Este é o perfil de um aluno da escola de magia e desenvolvimento. Aqui
        são registradas suas conquistas, habilidades e evolução no aprendizado
        de feitiços digitais e programação.
      </p>

      <p className={styles.text}>
        Esta é uma rede social exclusiva para alunos e professores, onde
        compartilhamos projetos, aprendizados e experiências mágicas dentro do
        mundo do código.
      </p>

      <div className={styles.quote}>
        “Cada linha de código é um feitiço que constrói o futuro.”
      </div>

      <a href="/" className={styles.link}>
        Voltar para o feed
      </a>
    </main>
  );
};
