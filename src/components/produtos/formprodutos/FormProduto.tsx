import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { buscar, cadastrar, atualizar } from "../../../services/Services";

import type Categoria from "../../../models/Categoria";
import type Produto from "../../../models/Produto";

function FormProduto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categorias, setCategorias] = useState<Categoria[]>([]);

  const [produto, setProduto] = useState<Produto>({
    id: 0,
    nome: "",
    preco: 0,
    foto: "",
    categoria: { id: 0 },
  });

  async function buscarCategorias() {
    await buscar("/categorias", setCategorias);
  }

  async function buscarProduto(id: string) {
    await buscar(`/produtos/${id}`, setProduto);
  }

  useEffect(() => {
    buscarCategorias();

    if (id !== undefined) {
      buscarProduto(id);
    }
  }, [id]);

  /** Atualiza nome, foto e PREÇO (convertendo para Number) */
  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setProduto({
      ...produto,
      [name]:
        name === "preco"
          ? Number(value.replace(",", ".")) // transforma string em número
          : value,
    });
  }

  /** Atualiza categoria enviando somente o ID (correto para o backend) */
  function atualizarCategoria(e: ChangeEvent<HTMLSelectElement>) {
    setProduto({
      ...produto,
      categoria: {
        id: Number(e.target.value),
      },
    });
  }

  /** Envia o produto para o backend */
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (id !== undefined) {
      await atualizar("/produtos", produto, setProduto);
      alert("Produto atualizado!");
    } else {
      await cadastrar("/produtos", produto, setProduto);
      alert("Produto cadastrado!");
    }

    navigate("/produtos");
  }

  return (
    <div className="container mx-auto max-w-md bg-white shadow p-6 rounded mt-8">

      <h2 className="text-xl font-bold mb-4 text-emerald-700">
        {id ? "Editar Produto" : "Cadastrar Produto"}
      </h2>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">

        {/* Nome */}
        <input
          type="text"
          name="nome"
          value={produto.nome}
          onChange={atualizarEstado}
          placeholder="Nome do produto"
          className="border p-2 rounded"
          required
        />

        {/* Preço sem setinhas */}
        <input
          type="text"
          name="preco"
          value={produto.preco}
          onChange={atualizarEstado}
          placeholder="Preço"
          className="border p-2 rounded"
          inputMode="decimal"
          pattern="^[0-9]*[.,]?[0-9]*$"
          required
        />

        {/* Foto */}
        <input
          type="text"
          name="foto"
          value={produto.foto}
          onChange={atualizarEstado}
          placeholder="URL da foto"
          className="border p-2 rounded"
          required
        />

        {/* Selecionar categoria */}
        <select
          onChange={atualizarCategoria}
          className="border p-2 rounded"
          required
          value={produto.categoria?.id || ""}
        >
          <option value="" disabled>
            Selecione a categoria
          </option>

          {categorias.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.nome}
            </option>
          ))}
        </select>

        {/* Botão */}
        <button
          type="submit"
          className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
        >
          {id ? "Atualizar" : "Cadastrar"}
        </button>

      </form>
    </div>
  );
}

export default FormProduto;
