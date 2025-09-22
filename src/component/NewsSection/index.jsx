import React from "react";
import { Fade } from "react-awesome-reveal";

const NewsSection = () => {
  return (
    <section className="w-full flex justify-center px-4 py-12 bg-gray-100 text-gray-900">
      <div className="w-full max-w-4xl text-center flex flex-col items-center">
        {/* Título principal */}
        <Fade direction="up" delay={150} cascade damping={0.1} triggerOnce>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl mb-4 leading-tight">
            O quanto <span className="text-orange-500">você está perdendo</span> por não estar na internet?
          </h2>

          {/* Subtítulo */}
          <p className="text-gray-700 text-base md:text-lg mb-8 font-open-sans leading-relaxed">
            "Se seu negócio não está na internet ele não existe."
          </p>
        </Fade>

        {/* Grid de imagens (notícias) */}
        <Fade direction="up" delay={150} cascade damping={0.1} triggerOnce>
          <div className="flex flex-col gap-6 w-full max-w-2xl">
            <img
              src="/imagem1.webp"
              alt="Notícia 1"
              className="w-full rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105"
            />
            <img
              src="/noticia2.webp"
              alt="Notícia 2"
              className="w-full rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105"
            />
            <img
              src="/noticia3.webp"
              alt="Notícia 3"
              className="w-full rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-105"
            />
          </div>
        </Fade>
      </div>
    </section>
  );
};

export default NewsSection;
