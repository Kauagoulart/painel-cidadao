import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <span className={styles.dot} />
        <span className={styles.brandText}>Painel do Cidadão</span>
      </div>
      <div className={styles.links}>
        <NavLink to="/" end className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>Início</NavLink>
        <NavLink to="/dados" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>Dados</NavLink>
        <NavLink to="/configuracoes" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>Configurações</NavLink>
      </div>
      <button className={styles.themeBtn} onClick={toggleTheme} title="Alternar tema">
        {theme === 'light' ? '○' : '●'}
      </button>
    </nav>
  );
}
