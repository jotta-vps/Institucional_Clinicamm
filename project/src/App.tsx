import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Servicos from './pages/Servicos';
import Unidades from './pages/Unidades';
import FAQ from './pages/FAQ';
import Contato from './pages/Contato';
import PCMSO from './pages/servicos/PCMSO';
import PCA from './pages/servicos/PCA';
import PGR from './pages/servicos/PGR';
import PPR from './pages/servicos/PPR';
import LTCAT from './pages/servicos/LTCAT';
import ExamesClinicos from './pages/servicos/ExamesClinicos';
import Treinamentos from './pages/servicos/Treinamentos';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/servicos/pcmso" element={<PCMSO />} />
          <Route path="/servicos/pca" element={<PCA />} />
          <Route path="/servicos/pgr" element={<PGR />} />
          <Route path="/servicos/ppr" element={<PPR />} />
          <Route path="/servicos/ltcat" element={<LTCAT />} />
          <Route path="/servicos/exames-clinicos" element={<ExamesClinicos />} />
          <Route path="/servicos/treinamentos" element={<Treinamentos />} />
          <Route path="/unidades" element={<Unidades />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contato" element={<Contato />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
