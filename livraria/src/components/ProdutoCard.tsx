import type { Produto } from "../types/Produto";
import FavoriteColor from "./FavoriteColor";

interface Props {
  produto: Produto;
}

function ProdutoCard({ produto }: Props) {
  return (
    <div className="w3-col l4 m6 s12 w3-padding-16">
      <div className="w3-card">
        <img
          src={produto.imagem}
          alt={produto.titulo}
          style={{ width: "70%" }}
        />
        <FavoriteColor titulo={produto.titulo} preco={produto.preco} />
      </div>
    </div>
  );
}

export default ProdutoCard;
