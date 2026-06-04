import db from "../data/db.json";
import type { Produto } from "../types/Produto";
import ProdutoCard from "./ProdutoCard";

const listprodutos = db.livros as Produto[];

function ProdutoList() {
  return (
    <div className="w3-row">
      {listprodutos.map((produto) => (
        <ProdutoCard key={produto.id} produto={produto} />
      ))}
    </div>
  );
}

export default ProdutoList;
