import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type Categoria from "../../../models/Categoria"
import { buscar, deletar } from "../../../services/Services"

function DeletarCategoria() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [categoria, setCategoria] = useState<Categoria>()

  async function buscarCategoria(id: string) {
    await buscar(`/categorias/${id}`, setCategoria)
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarCategoria(id)
    }
  }, [id])

  async function excluir() {
    await deletar(`/categorias/${id}`)
    alert("Categoria excluída!")
    navigate("/categorias")
  }

  function cancelar() {
    navigate("/categorias")
  }

  return (
    <div className="container mx-auto max-w-md bg-white shadow p-6 rounded mt-6">

      <h2 className="text-xl font-bold text-red-600 mb-4">
        Deletar Categoria
      </h2>

      <p className="mb-6">
        Tem certeza que deseja excluir a categoria:
        <span className="font-semibold"> {categoria?.nome}</span>?
      </p>

      <div className="flex gap-4">
        <button onClick={excluir} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
          Excluir
        </button>

        <button onClick={cancelar} className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">
          Cancelar
        </button>
      </div>

    </div>
  )
}

export default DeletarCategoria
