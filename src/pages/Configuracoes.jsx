import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import styles from './Configuracoes.module.css';

export default function Configuracoes() {
  const { theme, toggleTheme } = useTheme();
  const [density, setDensity] = useState(() => localStorage.getItem('density') || 'normal');
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'pt-BR');
  const [saved, setSaved] = useState(false);

  const save = () => {
    localStorage.setItem('density', density);
    localStorage.setItem('lang', lang);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Preferências</p>
        <h1 className={styles.title}>Configurações</h1>
        <p className={styles.sub}>Personalize sua experiência no painel</p>
      </header>

      <div className={styles.sections}>
        <section className={styles.section}>
          <h2 className={styles.secTitle}>Aparência</h2>
          <div className={styles.row}>
            <div>
              <div className={styles.rowLabel}>Tema da interface</div>
              <div className={styles.rowSub}>Escolha entre modo claro e escuro</div>
            </div>
            <button className={`${styles.toggle} ${theme === 'dark' ? styles.on : ''}`} onClick={toggleTheme} aria-label="Alternar tema">
              <span className={styles.thumb} />
            </button>
          </div>
          <div className={styles.divider}/>
          <div className={styles.row}>
            <div>
              <div className={styles.rowLabel}>Densidade de conteúdo</div>
              <div className={styles.rowSub}>Espaçamento entre elementos da lista</div>
            </div>
            <select className={styles.select} value={density} onChange={e => setDensity(e.target.value)}>
              <option value="compact">Compacto</option>
              <option value="normal">Normal</option>
              <option value="comfortable">Confortável</option>
            </select>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.secTitle}>Regional</h2>
          <div className={styles.row}>
            <div>
              <div className={styles.rowLabel}>Idioma e formato</div>
              <div className={styles.rowSub}>Formato de datas e moeda</div>
            </div>
            <select className={styles.select} value={lang} onChange={e => setLang(e.target.value)}>
              <option value="pt-BR">Português (Brasil)</option>
              <option value="en-US">English (US)</option>
              <option value="es-AR">Español (Argentina)</option>
            </select>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.secTitle}>Sobre o sistema</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}><span className={styles.infoKey}>Versão</span><span className={styles.infoVal}>1.0.0</span></div>
            <div className={styles.infoItem}><span className={styles.infoKey}>Framework</span><span className={styles.infoVal}>React + Vite</span></div>
            <div className={styles.infoItem}><span className={styles.infoKey}>API</span><span className={styles.infoVal}>JSONPlaceholder</span></div>
            <div className={styles.infoItem}><span className={styles.infoKey}>Roteamento</span><span className={styles.infoVal}>React Router DOM</span></div>
            <div className={styles.infoItem}><span className={styles.infoKey}>HTTP</span><span className={styles.infoVal}>Axios</span></div>
            <div className={styles.infoItem}><span className={styles.infoKey}>Estado Global</span><span className={styles.infoVal}>Context API</span></div>
          </div>
        </section>
      </div>

      <div className={styles.footer}>
        {saved && <span className={styles.savedMsg}>✓ Preferências salvas com sucesso</span>}
        <button className={styles.saveBtn} onClick={save}>Salvar preferências</button>
      </div>
    </div>
  );
}
