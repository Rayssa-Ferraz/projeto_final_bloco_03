import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Produto from "../../../models/Produto";
import { buscar, deletar } from "../../../services/Services";

function DeletarProduto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [produto, setProduto] = useState<Produto>();

  async function buscarProduto(id: string) {
    await buscar(`/produtos/${id}`, setProduto);
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarProduto(id);
    }
  }, [id]);

  async function excluir() {
    await deletar(`/produtos/${id}`);
    alert("Produto excluído!");
    navigate("/produtos");
  }

  return (
    <div className="container mx-auto max-w-md bg-white shadow p-6 rounded mt-6">

      <h2 className="text-xl font-bold text-red-600 mb-4">
        Deletar Produto
      </h2>

      <p>
        Tem certeza que deseja excluir o produto
        <span className="font-semibold"> {produto?.nome}</span>?
      </p>

      <div className="flex gap-3 mt-6">
        <button onClick={excluir} className="bg-red-600 text-white px-4 py-2 rounded">
          Excluir
        </button>

        <button onClick={() => navigate("/produtos")} className="bg-gray-300 px-4 py-2 rounded">
          Cancelar
        </button>
      </div>

    </div>
  );
}

export default DeletarProduto;
