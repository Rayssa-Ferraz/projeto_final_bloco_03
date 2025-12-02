import { Route, Routes } from 'react-router-dom';
import Footer from './components/footer/Footer';
import Navbar from './components/navbar/Navbar';
import Home from './pages/home/Home';
import ListaCategorias from './components/categorias/listarcategorias/ListarCategorias';
import FormCategoria from './components/categorias/formcategorias/FormCategoria';
import DeletarCategoria from './components/categorias/deletarcategorias/DeletarCategoria';
import ListaProdutos from './components/produtos/listarprodutos/ListarProduto';
import FormProduto from './components/produtos/formprodutos/FormProduto';
import DeletarProduto from './components/produtos/deletarprodutos/DeletarProduto';
import Carrinho from './components/carrinho/Carrinho';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      
      <Navbar />

      {/* AQUI é o segredo! */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/categorias" element={<ListaCategorias />} />
          <Route path="/categorias/cadastrar" element={<FormCategoria />} />
          <Route path="/categorias/editar/:id" element={<FormCategoria />} />
          <Route path="/categorias/deletar/:id" element={<DeletarCategoria />} />
          <Route path="/produtos" element={<ListaProdutos />} />
          <Route path="/produtos/cadastrar" element={<FormProduto />} />
          <Route path="/produtos/editar/:id" element={<FormProduto />} />
          <Route path="/produtos/deletar/:id" element={<DeletarProduto />} />
          <Route path="/carrinho" element={<Carrinho />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
