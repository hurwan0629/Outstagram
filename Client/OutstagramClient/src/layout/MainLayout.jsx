import { Outlet, useNavigate } from "react-router";
import styles from "./MainLayout.module.css";

export default function MainLayout() {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    const token = localStorage.getItem("token");
    navigate(token ? "/main" : "/");
  };

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <button
          type="button"
          className={styles.logo}
          onClick={handleLogoClick}
          aria-label="Outstagram main page"
        >
          Outstagram
        </button>
      </header>

      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  )
}
