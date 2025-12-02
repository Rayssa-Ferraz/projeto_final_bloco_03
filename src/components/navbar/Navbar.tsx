import { Link } from "react-router-dom"

function Navbar() {
    return (
        <>
            <div className="w-full flex justify-center py-4 bg-emerald-700 p-4 text-white">

                <div className="container flex justify-between text-lg mx-8">
                    <Link to="/home" className="font-bold text-3xl  hover:text-emerald-200 transition">
                        PharmaVip
                    </Link>

                    <div className="flex gap-4">
                        Produto
                        Cadastrar Produto
                        <div className="flex gap-4">
                            <Link
                                to="/categorias"
                                className="font-semibold hover:underline hover:text-emerald-200 transition"
                            >
                                Categoria
                            </Link>

                            <Link
                                to="/categorias/cadastrar"
                                className="font-semibold hover:underline hover:text-emerald-200 transition"
                            >
                                Cadastrar Categoria
                            </Link>
                        </div>



                    </div>
                </div>
            </div>

        </>
    )
}

export default Navbar
