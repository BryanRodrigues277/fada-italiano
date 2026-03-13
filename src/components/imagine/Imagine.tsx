import { Check } from 'lucide-react';

export default function Imagine() {
  return (
    <section className="py-16 bg-[#f5f0e8]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#333333]">
            Tocco morbido, colori che riscaldano, modelli che incantano.
          </h2>

          <p className="text-lg text-[#666666] mb-4 leading-relaxed max-w-3xl mx-auto">
            Immagina di creare una fata magica con le sue ali brillanti per la cameretta del tuo bambino, o una piccola fata del bosco che lascia ogni bambino incantato. Ogni fata è un'opera d'arte che porta fascino e fantasia in ogni ambiente!
          </p>

          <p className="text-lg text-[#666666] mb-8 leading-relaxed max-w-3xl mx-auto">
            Questo è ciò che imparerai con l' <strong className="text-[#2E7D32]">E-book Fate Amigurumi!</strong>
          </p>

          <div className="mb-8">
            <img
              src="https://i.postimg.cc/XYrsSsx0/DPpp2-790x1024.webp"
              alt="Fata Amigurumi"
              loading="lazy"
              className="w-full max-w-md mx-auto rounded-xl shadow-lg"
            />
          </div>

          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-[#333333]">
            Con schemi esclusivi, potrai creare fate incredibili, come:
          </h3>

          <div className="max-w-2xl mx-auto">
            <ul className="space-y-3 text-left">
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-[#2E7D32] flex-shrink-0 mt-0.5" strokeWidth={3} />
                <span className="text-lg text-[#666666]">Fata del bosco perfetta per decorare</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-[#2E7D32] flex-shrink-0 mt-0.5" strokeWidth={3} />
                <span className="text-lg text-[#666666]">Fata magica che incanta i bambini</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-[#2E7D32] flex-shrink-0 mt-0.5" strokeWidth={3} />
                <span className="text-lg text-[#666666]">Fata dai colori tenui per la cameretta</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-[#2E7D32] flex-shrink-0 mt-0.5" strokeWidth={3} />
                <span className="text-lg text-[#666666]">Fata piccola ideale come bomboniera</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-[#2E7D32] flex-shrink-0 mt-0.5" strokeWidth={3} />
                <span className="text-lg text-[#666666]">E molti altri modelli (ci sono alcune sorprese che ti aspettano!)</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
