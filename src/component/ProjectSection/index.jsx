import React, { useMemo, useState } from "react";
import ReactPaginate from "react-paginate";
import img2 from "../../assets/web1.webp";
import img1 from "../../assets/web.webp";
import img3 from "../../assets/web3.webp";
import img4 from "../../assets/web4.webp";
import { Fade } from "react-awesome-reveal";

const testimonials = [
  {
    id: 1,
    image: img4,
    subtitle: "Apresentação digital de luxo para acelerar a locação de apartamentos.",
  },
  {
    id: 2,
    image: img2,
    subtitle:
      "Landing page de alto impacto para vender unidades de um lançamento na planta.",
  },
  {
    id: 3,
    image: img3,
    subtitle: "Site com filtro de imóveis avançado, gerando leads 3x mais qualificados",
  },
  {
    id: 4,
    image: img1,
    subtitle: "Design focado em conversão que dobra o número de contatos recebidos pelo WhatsApp.",
  },
];

export default function ProjectSection({ menuOpen }) {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const pageCount = Math.ceil(testimonials.length / itemsPerPage);

  const currentItems = useMemo(() => {
    const start = currentPage * itemsPerPage;
    return testimonials.slice(start, start + itemsPerPage);
  }, [currentPage]);

  return (
    <section
      className={`w-full py-16 px-4 ${
        menuOpen ? "hidden" : ""
      } bg-gray-100 text-gray-900`}
    >
      <div className="max-w-5xl mx-auto text-center">
        <Fade direction="up" delay={150} cascade damping={0.1} triggerOnce>
          <p className="text-orange-500 font-semibold tracking-widest text-sm mb-2 uppercase">
            SITES QUE VENDEM
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-12 font-poppins">
              Ideias que <span className="text-orange-500">ganham</span> vida
          </h2>
        </Fade>

        {/* Grid */}
        <Fade direction="up" delay={150} cascade damping={0.1} triggerOnce>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-2 items-end">
            {currentItems.map((t) => (
              <div
                key={t.id}
                className="rounded-lg bg-white shadow-md overflow-hidden hover:scale-[1.02] transition-transform duration-300 h-fit"
              >
                <img
                  src={t.image}
                  alt={t.subtitle}
                  className="w-full object-contain"
                />
                <div className="p-4">
                  <p className="text-gray-800 font-open-sans text-base">
                    {t.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Fade>

        {/* Paginação */}
        <ReactPaginate
          breakLabel="…"
          nextLabel="→"
          previousLabel="←"
          pageRangeDisplayed={2}
          marginPagesDisplayed={1}
          pageCount={pageCount}
          onPageChange={(e) => setCurrentPage(e.selected)}
          forcePage={currentPage}
          renderOnZeroPageCount={null}
          containerClassName="flex justify-center gap-3 list-none mt-10 flex-wrap"
          pageLinkClassName="px-4 py-2 border border-gray-300 rounded-full text-gray-900 text-sm hover:border-orange-500 hover:text-orange-500 transition"
          activeLinkClassName="bg-orange-500 border-orange-500 text-white"
          previousLinkClassName="px-4 py-2 border border-gray-300 rounded-full text-gray-900 text-sm hover:border-orange-500 hover:text-orange-500 transition"
          nextLinkClassName="px-4 py-2 border border-gray-300 rounded-full text-gray-900 text-sm hover:border-orange-500 hover:text-orange-500 transition"
          disabledLinkClassName="opacity-40 cursor-not-allowed"
        />
      </div>
    </section>
  );
}
