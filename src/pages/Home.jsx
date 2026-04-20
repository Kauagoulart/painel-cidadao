import { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Home.module.css';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';
const USERS_URL = 'https://jsonplaceholder.typicode.com/users';
const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos';

const categorias = ['Infraestrutura', 'Saúde', 'Educação', 'Habitação', 'Saneamento'];
function getCategoria(id) { return categorias[(id - 1) % categorias.length]; }
function getStatus(id) {
  const s = ['Ativo', 'Ativo', 'Concluído', 'Em Análise'];
  return s[(id - 1) % s.length];
}
function getOrcamento(id) { return ((id * 137) % 900 + 100) * 1000; }

export default function Home() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [posts, users, todos] = await Promise.all([
          axios.get(POSTS_URL),
          axios.get(USERS_URL),
          axios.get(TODOS_URL)
        ]);
        const projetos = posts.data.slice(0, 30).map(p => ({
          ...p,
          categoria: getCategoria(p.id),
          status: getStatus(p.id),
          orcamento: getOrcamento(p.id)
        }));
        const ativos = projetos.filter(p => p.status === 'Ativo').length;
        const totalOrc = projetos.reduce((s, p) => s + p.orcamento, 0);
        const conc = projetos.filter(p => p.status === 'Concluído').length;
        setStats({ total: projetos.length, ativos, totalOrc, municipios: users.data.length, conc, pendentes: todos.data.filter(t => !t.completed).length });
      } catch (e) {
        setError('Não foi possível carregar os dados. Verifique sua conexão.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const fmt = (n) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(n);

  if (loading) return <div className={styles.state}><div className={styles.spinner} /><span>Carregando dados...</span></div>;
  if (error) return <div className={styles.state}><span className={styles.err}>⚠ {error}</span></div>;

  const cards = [
    { label: 'Total de Projetos', value: stats.total, tag: 'projetos', color: 'blue' },
    { label: 'Projetos Ativos', value: stats.ativos, tag: 'em andamento', color: 'green' },
    { label: 'Orçamento Total', value: fmt(stats.totalOrc), tag: 'aprovado', color: 'amber' },
    { label: 'Projetos Concluídos', value: stats.conc, tag: 'finalizados', color: 'neutral' },
    { label: 'Municípios', value: stats.municipios, tag: 'cadastrados', color: 'blue' },
    { label: 'Tarefas Pendentes', value: stats.pendentes, tag: 'aguardando', color: 'red' },
  ];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Portal de Transparência Municipal</p>
          <h1 className={styles.title}>Painel de Gestão Pública</h1>
          <p className={styles.sub}>Dados atualizados em tempo real via API pública</p>
        </div>
        <div className={styles.badge}>Dados Públicos</div>
      </header>

      <div className={styles.grid}>
        {cards.map((c, i) => (
          <div key={i} className={`${styles.card} ${styles[c.color]}`}>
            <span className={styles.cardLabel}>{c.label}</span>
            <span className={styles.cardValue}>{c.value}</span>
            <span className={styles.cardTag}>{c.tag}</span>
          </div>
        ))}
      </div>

      <div className={styles.notice}>
        <span className={styles.noticeIcon}>ℹ</span>
        <p>Os dados exibidos são obtidos da API pública <strong>JSONPlaceholder</strong> e representados como projetos municipais fictícios para fins demonstrativos.</p>
      </div>
    </div>
  );
}
