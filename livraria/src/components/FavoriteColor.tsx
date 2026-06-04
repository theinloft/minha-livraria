import { useState } from "react";

interface Props {
  titulo: string;
  preco: number;
}

function FavoriteColor({ titulo, preco }: Props) {
  const [isRed, setIsRed] = useState(false);

  const cor = isRed ? "red" : "blue";

  return (
    <div className="w3-container w3-center">
      <h2 style={{ color: cor }}>{titulo}</h2>
      <button
        className="w3-btn w3-block"
        style={{ backgroundColor: cor, color: "white" }}
        onClick={() => setIsRed((prev) => !prev)}
      >
        {preco.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </button>
    </div>
  );
}

export default FavoriteColor;
