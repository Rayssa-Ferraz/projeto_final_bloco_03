import { Link } from "react-router-dom";
import type Produto from "../../../models/Produto";

function CardProduto({ produto }: { produto: Produto }) {

  function adicionarAoCarrinho() {
    const itens = JSON.parse(localStorage.getItem("carrinho") || "[]");

    itens.push(produto);

    localStorage.setItem("carrinho", JSON.stringify(itens));

    alert("Produto adicionado ao carrinho!");
  }

  return (
    <div className="p-4 bg-white rounded-lg shadow border">

      <img
        src={produto.foto}
        alt={produto.nome}
        className="w-full h-40 object-cover rounded"
      />

      <h3 className="mt-3 text-xl font-semibold text-emerald-700">
        {produto.nome}
      </h3>

      <p className="font-semibold">
        R$ {Number(produto.preco).toFixed(2)}
      </p>


      <p className="text-sm text-slate-500">
        Categoria: {produto.categoria?.nome}
      </p>

      <div className="flex gap-3 mt-4">
        <Link
          to={`/produtos/editar/${produto.id}`}
          className="bg-emerald-600 text-white px-3 py-1 rounded hover:bg-emerald-700"
        >
          Editar
        </Link>

        <Link
          to={`/produtos/deletar/${produto.id}`}
          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
        >
          Deletar
        </Link>
      </div>

      <button
        onClick={adicionarAoCarrinho}
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Adicionar ao carrinho
      </button>

    </div>
  );
}

export default CardProduto;
