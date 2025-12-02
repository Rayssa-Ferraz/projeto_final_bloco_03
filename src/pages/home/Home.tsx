export function Home() {
  return (
    <section className="w-full flex flex-col items-center justify-center px-4 py-10">

      {/* HERO */}
      <div className="text-center max-w-2xl mb-12">
        <img
          src="https://ik.imagekit.io/f9incgeso/file_0000000081e8720eb73da62d619d02ac.png?updatedAt=1764697311643"
          alt="Logo PharmaVip"
          className="mx-auto w-28 mb-4 drop-shadow-lg"
        />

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

        {/* CARD 1 */}
        <div className="
    p-6 rounded-xl bg-white border border-emerald-300
    shadow-md hover:shadow-xl 
    transition-all duration-300
    hover:-translate-y-1 hover:border-emerald-500
  ">
          <h3 className="text-xl font-semibold text-emerald-700 mb-2">
            Qualidade Garantida
          </h3>
          <p className="text-slate-600">
            Trabalhamos apenas com marcas confiáveis e produtos selecionados com rigor.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="
    p-6 rounded-xl bg-white border border-emerald-300
    shadow-md hover:shadow-xl 
    transition-all duration-300
    hover:-translate-y-1 hover:border-emerald-500
  ">
          <h3 className="text-xl font-semibold text-emerald-700 mb-2">
            Melhores Preços
          </h3>
          <p className="text-slate-600">
            Promoções exclusivas e ofertas especiais todos os dias para você economizar.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="
    p-6 rounded-xl bg-white border border-emerald-300
    shadow-md hover:shadow-xl 
    transition-all duration-300
    hover:-translate-y-1 hover:border-emerald-500
  ">
          <h3 className="text-xl font-semibold text-emerald-700 mb-2">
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