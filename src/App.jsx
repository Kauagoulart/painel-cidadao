import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dados from './pages/Dados';
import Configuracoes from './pages/Configuracoes';
import styles from './App.module.css';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className={styles.layout}>
          <Navbar />
          <main className={styles.main}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dados" element={<Dados />} />
              <Route path="/configuracoes" element={<Configuracoes />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
