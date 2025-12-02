import { useEffect, useState } from "react";

function Carrinho() {
  const [itens, setItens] = useState<any[]>([]);

  useEffect(() => {
    const dados = JSON.parse(localStorage.getItem("carrinho") || "[]");
    setItens(dados);
  }, []);

  /** Excluir um item */
  function removerItem(index: number) {
    const novoCarrinho = itens.filter((_, i) => i !== index);
    setItens(novoCarrinho);
    localStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
  }

  /** Limpar carrinho inteiro */
  function limparCarrinho() {
    setItens([]);
    localStorage.setItem("carrinho", "[]");
  }

  /** Somar o total */
  const total = itens.reduce((sum, item) => sum + Number(item.preco), 0);

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-emerald-700">Seu Carrinho</h2>

      {itens.length === 0 && (
        <p className="text-slate-600 text-lg">Seu carrinho está vazio.</p>
      )}

      <div className="flex flex-col gap-4">
        {itens.map((item, index) => (
          <div
            key={index}
            className="p-4 bg-white border shadow rounded-lg flex justify-between items-center hover:shadow-lg transition-all"
          >
            <div>
              <h3 className="text-xl font-bold">{item?.nome}</h3>
              <p className="font-semibold text-emerald-700">
                R$ {Number(item?.preco).toFixed(2)}
              </p>
            </div>

            <button
              onClick={() => removerItem(index)}
              className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700"
            >
              Excluir
            </button>
          </div>
        ))}
      </div>

      {itens.length > 0 && (
        <div className="mt-6 p-4 bg-gray-100 rounded shadow">
          <h3 className="text-xl font-bold">Total:  
            <span className="text-emerald-700 ml-2">
              R$ {total.toFixed(2)}
            </span>
          </h3>

          <button
            onClick={limparCarrinho}
            className="mt-4 w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
          >
            Limpar Carrinho
          </button>
        </div>
      )}
    </div>
  );
}

export default Carrinho;
