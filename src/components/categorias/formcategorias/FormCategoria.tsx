import { type ChangeEvent, type FormEvent, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type Categoria from "../../../models/Categoria"
import { atualizar, buscar, cadastrar } from "../../../services/Services"

function FormCategoria() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    nome: ""
  })

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value,
    })
  }

  async function buscarPorId(id: string) {
    await buscar(`/categorias/${id}`, setCategoria)
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id)
    }
  }, [id])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (id !== undefined) {
      await atualizar("/categorias", categoria, setCategoria)
      alert("Categoria atualizada!")
    } else {
      await cadastrar("/categorias", categoria, setCategoria)
      alert("Categoria cadastrada!")
    }

    navigate("/categorias")
  }

  return (
    <div className="container mx-auto max-w-md bg-white shadow p-6 rounded mt-6">

      <h2 className="text-xl font-bold mb-4 text-emerald-700">
        {id !== undefined ? "Editar Categoria" : "Cadastrar Categoria"}
      </h2>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">

        <input
          type="text"
          name="nome"
          value={categoria.nome}
          onChange={atualizarEstado}
          placeholder="Nome da categoria"
          className="border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-emerald-800"
        >
          {id !== undefined ? "Atualizar" : "Cadastrar"}
        </button>

      </form>

    </div>
  )
}

export default FormCategoria
