import { useState } from "react";

const slides = [
  { id: 1, imagem: "wClassicos.webp" },
  { id: 2, imagem: "wINFANTOJUVENIL.webp" },
  { id: 3, imagem: "wNegociosDesenvolvimentoProfissional.webp" },
];

function Carousel() {
  const [slideIndex, setSlideIndex] = useState(0);

  const anterior = () => {
    setSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const proximo = () => {
    setSlideIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={{ position: "relative" }}>
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className="mySlides"
          style={{ display: i === slideIndex ? "block" : "none" }}
        >
          <img
            src={slide.imagem}
            alt={`Slide ${slide.id}`}
            style={{ width: "100%" }}
          />
        </div>
      ))}

      <button className="w3-button w3-black w3-display-left" onClick={anterior}>
        &#10094;
      </button>
      <button className="w3-button w3-black w3-display-right" onClick={proximo}>
        &#10095;
      </button>

      <div className="w3-center w3-padding">
        {slides.map((slide, i) => (
          <span
            key={slide.id}
            className={`demo w3-badge w3-margin ${i === slideIndex ? "w3-white" : "w3-gray"}`}
            onClick={() => setSlideIndex(i)}
            style={{ cursor: "pointer" }}
          />
        ))}
      </div>
    </div>
  );
}
export default Carousel;
