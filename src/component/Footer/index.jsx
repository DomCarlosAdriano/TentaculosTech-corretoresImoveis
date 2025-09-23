import React from "react";
import { FaEnvelope, FaInstagram, FaWhatsapp } from "react-icons/fa";

const Footer = ({ menuOpen }) => {
  if (menuOpen) return null;

  return (
    <footer className="w-full bg-gray-100 border-t border-gray-300 text-gray-700 px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row flex-wrap justify-between items-center gap-4">
        {/* Texto à esquerda */}
        <p className="flex-1 min-w-[200px] text-sm text-center md:text-left font-open-sans">
          © 2025 TentaculosTech, Inc. Todos os direitos reservados.
        </p>

        {/* Links do meio */}
        <ul className="flex gap-6 flex-wrap justify-center">
          <li>
            <a  href="https://wa.me/5582991286255" target="_blank" rel="noopener noreferrer"
              className="text-gray-900 font-semibold hover:text-orange-500 transition-colors font-poppins"
            >
              Contato
            </a>
          </li>
          <li>
            <a  href="https://wa.me/5582991286255" target="_blank" rel="noopener noreferrer"
              className="text-gray-900 font-semibold hover:text-orange-500 transition-colors font-poppins"
            >
              Serviços
            </a>
          </li>
          <li>
            <a  href="https://wa.me/5582991286255" target="_blank" rel="noopener noreferrer"
              className="text-gray-900 font-semibold hover:text-orange-500 transition-colors font-poppins"
            >
              Sobre
            </a>
          </li>
        </ul>

        {/* Redes sociais à direita */}
        <div className="flex gap-4 justify-center">
          <a
            href="https://www.instagram.com/tentaculos_tech/"
            className="text-gray-900 hover:text-orange-500 transition-colors text-2xl"
          >
            <FaInstagram />
          </a>
          <a  href="https://wa.me/5582991286255" target="_blank" rel="noopener noreferrer"
            className="text-gray-900 hover:text-orange-500 transition-colors text-2xl"
          >
            <FaEnvelope />
          </a>
          <a  href="https://wa.me/5582991286255" target="_blank" rel="noopener noreferrer"
            className="text-gray-900 hover:text-orange-500 transition-colors text-2xl"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
