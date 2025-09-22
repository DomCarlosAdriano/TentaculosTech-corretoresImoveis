import { FaEnvelope } from "react-icons/fa";

export default function Header() {
  return (
    <header className="w-full p-4 z-10 bg-grayLight shadow-md">
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <h1 className=" text-2xl font-poppins font-bold text-primary tracking-wide">
          TentaculosTech
        </h1>

        {/* CTA Contato */}
        <a
          href="https://wa.me/5582991286255"
          className="flex bg-orange-500 items-center gap-2 px-5 py-2 rounded-lg font-medium text-white bg-accent 
                     hover:bg-orange-700 transition-colors duration-300"
        >
          <FaEnvelope className="text-lg" />
          Contato
        </a>
      </div>
    </header>
  );
}
