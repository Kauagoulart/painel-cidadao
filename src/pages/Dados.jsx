import { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Dados.module.css';

const categorias = ['Todos', 'Infraestrutura', 'Saúde', 'Educação', 'Habitação', 'Saneamento'];
const statusList = ['Todos', 'Ativo', 'Concluído', 'Em Análise'];
function getCategoria(id) { return ['Infraestrutura','Saúde','Educação','Habitação','Saneamento'][(id-1)%5]; }
function getStatus(id) { return ['Ativo','Ativo','Concluído','Em Análise'][(id-1)%4]; }
function getOrc(id) { return ((id*137)%900+100)*1000; }
const fmtBRL = n => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(n);

const statusColor = { 'Ativo': styles.green, 'Concluído': styles.blue, 'Em Análise': styles.amber };

export default function Dados() {
  const [projetos, setProjetos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busca, setBusca] = useState('');
  const [catFiltro, setCatFiltro] = useState('Todos');
  const [statusFiltro, setStatusFiltro] = useState('Todos');

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(r => {
        setProjetos(r.data.slice(0, 30).map(p => ({
          id: p.id,
          titulo: p.title.charAt(0).toUpperCase() + p.title.slice(1),
          descricao: p.body.replace(/\n/g,' ').slice(0,80)+'…',
          categoria: getCategoria(p.id),
          status: getStatus(p.id),
          orcamento: getOrc(p.id),
        })));
      })
      .catch(() => setError('Erro ao carregar dados. Tente novamente.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = projetos.filter(p => {
    const q = busca.toLowerCase();
    if (q && !p.titulo.toLowerCase().includes(q) && !p.categoria.toLowerCase().includes(q)) return false;
    if (catFiltro !== 'Todos' && p.categoria !== catFiltro) return false;
    if (statusFiltro !== 'Todos' && p.status !== statusFiltro) return false;
    return true;
  });

  if (loading) return <div className={styles.state}><div className={styles.spinner}/><span>Carregando projetos...</span></div>;
  if (error) return <div className={styles.state}><span className={styles.err}>⚠ {error}</span></div>;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Listagem Detalhada</p>
          <h1 className={styles.title}>Projetos Municipais</h1>
        </div>
        <span className={styles.count}>{filtered.length} resultado{filtered.length !== 1 ? 's' : ''}</span>
      </header>

      <div className={styles.filters}>
        <input
          className={styles.search}
          type="text"
          placeholder="Buscar por título ou categoria…"
          value={busca}
          onChange={e => setBusca(e.target.value)}
        />
        <select className={styles.select} value={catFiltro} onChange={e => setCatFiltro(e.target.value)}>
          {categorias.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className={styles.select} value={statusFiltro} onChange={e => setStatusFiltro(e.target.value)}>
          {statusList.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>Nenhum projeto encontrado para os filtros aplicados.</div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>Título</th>
                <th>Categoria</th>
                <th>Status</th>
                <th>Orçamento</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td className={styles.id}>{String(p.id).padStart(2,'0')}</td>
                  <td>
                    <div className={styles.titleCell}>{p.titulo}</div>
                    <div className={styles.desc}>{p.descricao}</div>
                  </td>
                  <td><span className={styles.cat}>{p.categoria}</span></td>
                  <td><span className={`${styles.status} ${statusColor[p.status]}`}>{p.status}</span></td>
                  <td className={styles.orc}>{fmtBRL(p.orcamento)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
