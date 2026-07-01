import logo from "./log.png";
import AsideLink from "../AsideLink";
import { IconFeed } from "../icons/IconFeed";
import { IconAccount } from "../icons/IconAccount";
import { IconInfo } from "../icons/IconInfo";
import { IconLogin } from "../icons/IconLogin";
import { Button } from "../Button";
import { Link } from "../Link";

import styles from "./aside.module.css";

export const Aside = () => {
  return (
    <aside className={styles.aside}>
      <nav>
        <ul>
          <li>
            <Link to="/">
              <img src={logo} alt="Logo da Code Connect" />
            </Link>
          </li>
          <li>
            <Button href="#" outline>
              Publicar
            </Button>
          </li>
          <li>
            <AsideLink href="/">
              <IconFeed />
              Feed
            </AsideLink>
          </li>
          <li>
            <AsideLink href="profile">
              <IconAccount />
              Perfil
            </AsideLink>
          </li>
          <li>
            <AsideLink href="about">
              <IconInfo />
              Sobre nós
            </AsideLink>
          </li>

          <li>
            <AsideLink href="/auth/logout">
              <IconLogin />
              Logout
            </AsideLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};
