import { AuthFormContainer } from "../../components/AuthFormContainer";
import { Checkbox } from "../../components/Checkbox";
import { Input } from "../../components/Input";
import { Label } from "../../components/Label";
import Typography from "../../components/Typography";
import { AuthLayout } from "../../layouts/Auth";
import { Button } from "../../components/Button";
import banner from "./login.png";
import { IconArrowFoward } from "../../components/icons/IconArrowFoward";
import { IconAssignement } from "../../components/icons/IconAssignement";
import { Form } from "../../components/Form";
import { Fieldset } from "../../components/Fieldset";
import { TextDivider } from "../../components/TextDivider";
import { Providers } from "../../components/Providers";
import { Link } from "../../components/Link";
import styles from "./login.module.css";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export const Login = () => {
  const auth = useAuth();
  const { login } = auth;
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  // Transformado em async para garantir a resolução correta da lógica
  const onSubmit = async (formData) => {
    setErrorMessage(""); // Reseta mensagens de erro anteriores

    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const response = await login(email, password);

      if (response && response.success) {
        navigate("/");
      } else {
        // Se cair aqui, define o erro ("Email ou senha incorretos") no estado da tela
        setErrorMessage(response?.error || "Ocorreu um erro ao fazer login.");
        console.error(response?.error);
      }
    } catch (error) {
      setErrorMessage("Erro de conexão no sistema de autenticação.");
      console.error(error);
    }
  };

  return (
    <AuthFormContainer bannerSrc={banner}>
      <Typography variant="h1" color="--offwhite">
        Login Hogwarts
      </Typography>
      <Typography variant="h2" color="--offwhite">
        Boas-vindas! Faça seu login.
      </Typography>

      <Form action={onSubmit}>
        {/* Exibe o erro visualmente na tela caso as credenciais estejam erradas */}
        {errorMessage && (
          <p style={{ color: "#ff4d4d", fontSize: "14px", margin: "10px 0" }}>
            {errorMessage}
          </p>
        )}

        <Fieldset>
          <Label>E-mail</Label>
          <Input
            name="email"
            id="email"
            type="email"
            placeholder="Digite seu e-mail"
            required
          />
        </Fieldset>
        <Fieldset>
          <Label>Senha</Label>
          <Input name="password" id="password" type="password" required />
          <Checkbox label="Lembrar-me" />
        </Fieldset>
        <Button type="submit">
          Login <IconArrowFoward />
        </Button>
      </Form>

      <footer className={styles.footer}>
        <Typography variant="body" color="--offwhite">
          TESTE
        </Typography>
        <Typography>-----------------------------------</Typography>
        <Typography>Email: admin@mail.com</Typography>
        <Typography>Senha: 123</Typography>
        <Typography>-----------------------------------</Typography>
        <Typography variant="body" color="--offwhite">
          Ainda não tem conta?
        </Typography>
        <Link to="/auth/register">
          <Typography variant="body" color="--highlight-green">
            Crie seu cadastro!
          </Typography>
          <IconAssignement color="#81FE88" />
        </Link>
      </footer>
    </AuthFormContainer>
  );
};
