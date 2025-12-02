import { Link } from "react-router-dom";
import { ShoppingCartIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

function Navbar() {
  const [qtdCarrinho, setQtdCarrinho] = useState(0);

  useEffect(() => {
    // Atualiza ao carregar
    const dados = JSON.parse(localStorage.getItem("carrinho") || "[]");
    setQtdCarrinho(dados.length);

    // Atualiza quando o carrinho mudar em outra parte da aplicação
    window.addEventListener("storage", () => {
      const dadosAtualizados = JSON.parse(
        localStorage.getItem("carrinho") || "[]"
      );
      setQtdCarrinho(dadosAtualizados.length);
    });
  }, []);

  return (
    <>
      <div className="w-full flex justify-center py-4 bg-emerald-700 p-4 text-white">
        <div className="container flex justify-between text-lg mx-8">
          <Link
            to="/home"
            className="font-bold text-3xl hover:text-emerald-200 transition"
          >
            PharmaVip
          </Link>

          <div className="flex gap-4 items-center">
            <Link
              to="/produtos"
              className="font-semibold hover:underline hover:text-emerald-200 transition"
            >
              Produto
            </Link>

            <Link
              to="/produtos/cadastrar"
              className="font-semibold hover:underline hover:text-emerald-200 transition"
            >
              Cadastrar Produto
            </Link>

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

            {/* Carrinho com BADGE */}
            <Link to="/carrinho" className="relative hover:text-emerald-200 transition">
              <ShoppingCartIcon size={30} weight="bold" />

              {qtdCarrinho > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs py-0.5 px-2 rounded-full">
                  {qtdCarrinho}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
