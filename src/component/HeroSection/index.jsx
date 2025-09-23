import React from "react";
import Lottie from "lottie-react";
import animationData from "../../assets/animation.json";

const HeroSection = () => {
  return (
    <section className="w-full bg-gray-100 py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center px-6 gap-12">
        {/* Texto */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold font-poppins text-gray-900 mb-6">
            Mais visibilidade e mais vendas para corretores de imóveis
          </h1>
          <p className="text-lg text-gray-700 font-open-sans mb-8">
            Criamos sites profissionais e campanhas online estratégicas para que
            seus imóveis sejam vistos por mais pessoas, aumentando suas
            oportunidades de negócio todos os dias.
          </p>
          <a  href="https://wa.me/5582991286255" target="_blank" rel="noopener noreferrer" className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
           Solicitar Orçamento Gratuito
          </a>
         
        </div>

        {/* Imagem */}
        <div className="flex justify-center md:justify-end">
          <Lottie
            animationData={animationData}
            loop={true}
            autoplay={true}
            className="w-full h-full "
            
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
