import { useEffect, useState } from "react"
import { buscar } from "../../../services/Services"
import CardCategoria from "../cardcategorias/CardCategoria"
import type Categoria from "../../../models/Categoria"

function ListaCategorias() {

  const [categorias, setCategorias] = useState<Categoria[]>([])

  async function buscarCategorias() {
    await buscar("/categorias", setCategorias)
  }

  useEffect(() => {
    buscarCategorias()
  }, [])

  return (
    <div className="container mx-auto my-6">
      <h2 className="text-2xl font-bold mb-4 text-emerald-700">Categorias</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categorias.map((categoria) => (
          <CardCategoria key={categoria.id} categoria={categoria} />
        ))}
      </div>
    </div>
  )
}

export default ListaCategorias
