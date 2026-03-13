export default function Testimonials() {
  return (
    <section className="py-20 px-5 bg-white">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-[32px] font-bold text-cinza-dark text-center mb-6">
          Cosa dicono le nostre allieve:
        </h2>

        <p className="text-lg text-cinza-medium text-center mb-12">
          +3.500 allieve stanno già creando le loro fate magiche
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-bege-light rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <img
              src="https://image2url.com/r2/default/images/1773416905048-4f5f46fd-ab4f-4857-bc1a-bb85ec3c3d60.png"
              alt="Testimonianza 1"
              loading="lazy"
              className="w-full h-auto block"
              style={{ imageRendering: 'auto', WebkitFontSmoothing: 'antialiased' }}
            />
          </div>

          <div className="bg-bege-light rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <img
              src="https://image2url.com/r2/default/images/1773417084306-4cabc5b1-bd21-42cb-aac7-c532ac6dcebb.png"
              alt="Testimonianza 2"
              loading="lazy"
              className="w-full h-auto block"
              style={{ imageRendering: 'auto', WebkitFontSmoothing: 'antialiased' }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
