import Carrousel from "./components/Carrousel";
import Menu from "./components/Menu";
import ProdutoList from "./components/ProdutoList";

function App() {
  return (
    <main>
      <Menu />
      <h1 className="w3-center w3-padding-16">Minha Livraria</h1>
      <Carrousel />
      <ProdutoList />
    </main>
  );
}
export default App;
