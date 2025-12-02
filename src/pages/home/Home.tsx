export function Home() {
  return (
    <section className="w-full flex flex-col items-center justify-center px-4 py-10">

      {/* HERO */}
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-5xl font-bold text-emerald-700 mb-4">
          PharmaVip
        </h1>
        <h2 className="text-2xl font-semibold text-emerald-500 mb-6">
          Sua farmácia online de confiança
        </h2>

        <p className="text-xl text-slate-600 font-medium">
          Sempre cuidando de você com os melhores preços, 
          produtos de qualidade e entrega rápida.
        </p>
      </div>

      {/* DESTAQUES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">

        <div className="p-6 rounded-xl shadow-md bg-white hover:shadow-lg transition-all border border-emerald-100">
          <h3 className="text-xl font-semibold text-emerald-600 mb-2">
            Qualidade Garantida
          </h3>
          <p className="text-slate-600">
            Trabalhamos apenas com marcas confiáveis e produtos selecionados com rigor.
          </p>
        </div>

        <div className="p-6 rounded-xl shadow-md bg-white hover:shadow-lg transition-all border border-emerald-100">
          <h3 className="text-xl font-semibold text-emerald-600 mb-2">
            Melhores Preços
          </h3>
          <p className="text-slate-600">
            Promoções exclusivas e ofertas especiais todos os dias para você economizar.
          </p>
        </div>

        <div className="p-6 rounded-xl shadow-md bg-white hover:shadow-lg transition-all border border-emerald-100">
          <h3 className="text-xl font-semibold text-emerald-600 mb-2">
            Entrega Rápida
          </h3>
          <p className="text-slate-600">
            Receba seus produtos em casa com agilidade e segurança.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Home;