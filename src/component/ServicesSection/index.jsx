import React from "react";
import eagleImg from "../../assets/eagle.webp";
import monkeyImg from "../../assets/monkey.webp";
import { Fade } from "react-awesome-reveal";

const CardSection = () => {
  return (
    <section className="w-full bg-gray-100 text-gray-800 px-6 py-16 relative">
      <div className="max-w-4xl mx-auto space-y-20">
        {/* BLOCO 1 */}
        <Fade direction="up" delay={150} cascade damping={0.1} triggerOnce>
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
            {/* Texto */}
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl font-poppins font-bold leading-snug">
                Aumente a visibilidade dos seus imóveis com campanhas online{" "}
              </h2>
              <p className="mt-6 font-open-sans text-gray-700 leading-relaxed">
                Anunciar imóveis de forma eficiente exige estratégia e
                conhecimento especializado. Com um profissional Gestor de
                Trafego cuidando de suas campanhas na internet, você alcança
                clientes realmente interessados e transforma contatos em vendas
                concretas.
              </p>
              <p className="mt-4 font-open-sans text-gray-700 leading-relaxed">
                Investir em campanhas bem planejadas garante que seus imóveis
                sejam vistos por quem realmente deseja comprar, aumentando suas
                vendas e reduzindo desperdício de tempo e dinheiro.
              </p>
            </div>

            {/* Imagem */}
            <div className="flex-1 relative flex justify-center mt-8 lg:mt-0">
              <img
                src={eagleImg}
                alt="Eagle"
                className="w-full max-w-sm rounded-2xl shadow-md bg-[#030B1F]"
              />
            </div>
          </div>
        </Fade>

        {/* BLOCO 2 */}
        <Fade direction="up" delay={150} cascade damping={0.1} triggerOnce>
          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-10 mt-12">
            {/* Texto */}
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl font-poppins font-bold leading-snug">
                Tenha um site e passe mais profissionalismo, conquistando confiança e vendas.
              </h2>
              <p className="mt-6 font-open-sans text-gray-700 leading-relaxed">
                Um site próprio transmite credibilidade e profissionalismo. Ele
                permite que seus imóveis sejam apresentados de forma organizada
                e atrativa, facilita o contato de interessados e fortalece sua
                reputação no mercado, gerando oportunidades de vendas
                constantes.
              </p>
              <p className="mt-4 font-open-sans text-gray-700 leading-relaxed">
                Com um site, seus imóveis ficam disponíveis online 24 horas,
                alcançando clientes realmente interessados sem depender apenas
                de indicações.
              </p>
              
            </div>

            {/* Imagem */}
            <div className="flex-1 flex justify-center mt-8 lg:mt-0">
              <img
                src={monkeyImg}
                alt="Monkey AI"
                className="w-full max-w-sm rounded-2xl shadow-md"
              />
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
};

export default CardSection;
