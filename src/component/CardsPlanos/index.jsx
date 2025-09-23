import React from "react";
import { Fade } from "react-awesome-reveal";


import cardWeb from "../../assets/card-web.webp";
import cardAds from "../../assets/card-ads.webp";
import cardBonus from "../../assets/card-bonus.webp";

const CardsPlanos = () => {
  const images = [cardWeb, cardAds, cardBonus];


  return (
    <section className="w-full bg-gray-100 text-gray-900 px-6 py-16">
      <Fade direction="up" delay={150} cascade damping={0.1} triggerOnce>
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="font-poppins font-bold text-2xl md:text-3xl lg:text-4xl mb-4 leading-tight">
            Escolha o <span className="text-orange-500"> plano que melhor atende</span> às necessidades da sua empresa
          </h2>
        </div>
      </Fade>

      <Fade direction="up" delay={150} cascade damping={0.1} triggerOnce>

        <a  href="https://wa.me/5582991286255" target="_blank" rel="noopener noreferrer" className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[cardWeb, cardAds, cardBonus].map((src, i) => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 ">
              <img src={src} alt={`card ${i}`} className="w-full rounded-2xl shadow-lg" />
            </div>
          ))}
        </a>
      </Fade>
    </section>
  );
};

export default CardsPlanos;