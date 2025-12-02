import { Link } from "react-router-dom"
import type Categoria from "../../../models/Categoria"

interface Props {
  categoria: Categoria
}

function CardCategoria({ categoria }: Props) {
  return (
    <div className="p-4 bg-white rounded-lg shadow border">
      <h3 className="text-xl font-semibold text-emerald-700">{categoria.nome}</h3>

      <div className="flex gap-3 mt-4">
        <Link
          to={`/categorias/editar/${categoria.id}`}
          className="bg-emerald-600 text-white px-3 py-1 rounded hover:bg-emerald-700"
        >
          Editar
        </Link>

        <Link
          to={`/categorias/deletar/${categoria.id}`}
          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
        >
          Deletar
        </Link>
      </div>
    </div>
  )
}

export default CardCategoria
