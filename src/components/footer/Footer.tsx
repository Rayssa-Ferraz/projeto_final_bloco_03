import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";

function Footer() {
  let data = new Date().getFullYear();

  return (
    <footer className="w-full bg-emerald-800 text-white py-4 px-2 mt-auto">
      <div className="container mx-auto flex flex-col items-center gap-2">
        <p className="text-base font-bold text-center md:text-xl">
          PharmaVip | Copyright: {data}
        </p>

        <p className="text-sm text-center md:text-lg">
          Acesse nossas redes sociais
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <a href="#" className="hover:text-emerald-300 transition">
            <LinkedinLogoIcon size={28} weight="bold" />
          </a>

          <a href="#" className="hover:text-emerald-300 transition">
            <InstagramLogoIcon size={28} weight="bold" />
          </a>

          <a href="#" className="hover:text-emerald-300 transition">
            <FacebookLogoIcon size={28} weight="bold" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
