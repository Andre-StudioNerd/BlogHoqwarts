export const NotFound = () => {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0f0f0f",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ color: "white", fontSize: "2rem" }}>
        Ops, estamos perdidos 😕
      </h1>

      <p style={{ color: "#aaa", marginTop: "10px" }}>
        A página que você tentou acessar não existe ou foi movida.
      </p>

      <a
        href="/"
        style={{
          marginTop: "20px",
          color: "#00bcd4",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        Voltar para o início
      </a>
    </main>
  );
};
