export default function AboutTeacher() {


  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Incontra la tua insegnante!
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="relative w-full max-w-md mx-auto">
                <img
                  src="https://i.postimg.cc/VkJKQK4f/Tapetes-Arts-1024x1024.webp"
                  alt="Heloísa Santos - Insegnante"
                  loading="lazy"
                  className="w-full rounded-xl shadow-2xl"
                />
              </div>
            </div>

            <div>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Ciao! mi chiamo <strong>Heloísa Santos</strong> e sono un'appassionata di amigurumi da oltre 5 anni. Ho creato questo e-book per mostrarti che, con le giuste tecniche, <strong>anche tu puoi creare fate belle e magiche che incantano ogni cameretta</strong>.
              </p>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
