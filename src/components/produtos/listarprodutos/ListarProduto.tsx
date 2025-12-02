import { useEffect, useState } from "react";
import { buscar } from "../../../services/Services";
import CardProduto from "../cardprodutos/CardProduto";
import type Produto from "../../../models/Produto";

function ListaProdutos() {

  const [produtos, setProdutos] = useState<Produto[]>([]);

  async function buscarProdutos() {
    await buscar("/produtos", setProdutos);
  }

  useEffect(() => {
    buscarProdutos();
  }, []);

  return (
    <div className="container mx-auto my-6">
      <h2 className="text-2xl font-bold mb-4 text-emerald-700">Produtos</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {produtos.map((produto) => (
          <CardProduto key={produto.id} produto={produto} />
        ))}
      </div>
    </div>
  );
}

export default ListaProdutos;
