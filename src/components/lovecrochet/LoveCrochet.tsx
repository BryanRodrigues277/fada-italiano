import { memo } from 'react';

function LoveCrochet() {
  return (
    <section className="py-20 px-5 bg-bege-light">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-[32px] md:text-[32px] font-bold text-cinza-dark mb-8">
          Immagina questo...
        </h2>

        <p className="text-lg text-cinza-medium mb-6 leading-relaxed">
          Una fata magica che decora la cameretta del bambino. Un bambino che gioca con la sua nuova amica alata. Una casa piena di fascino e fantasia con le tue creazioni fatte a mano.
        </p>

        <p className="text-lg text-cinza-medium mb-6 leading-relaxed">
          <strong>Tutto fatto con le tue mani.</strong>
        </p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <img
            src="https://image2url.com/r2/default/images/1770723199990-82858b5b-eb69-41e9-b385-e33876cf6fa3.jpg"
            alt="Fata Amigurumi 1"
            className="w-full h-auto rounded-xl shadow-md transition-transform duration-300 hover:scale-105"
          />
          <img
            src="https://image2url.com/r2/default/images/1770723304221-87f1b852-82d2-474b-a053-6c5480c288e9.jpg"
            alt="Fata Amigurumi 2"
            className="w-full h-auto rounded-xl shadow-md transition-transform duration-300 hover:scale-105"
          />
          <img
            src="https://image2url.com/r2/default/images/1770723326590-70e55a4f-8a2c-447a-80dd-fe1ad82ce20b.jpg"
            alt="Fata Amigurumi 3"
            className="w-full h-auto rounded-xl shadow-md transition-transform duration-300 hover:scale-105"
          />
          <img
            src="https://image2url.com/r2/default/images/1770723365216-fcd84d84-fa1f-4a4c-8dcb-ed40c2855d4a.jpg"
            alt="Fata Amigurumi 4"
            className="w-full h-auto rounded-xl shadow-md transition-transform duration-300 hover:scale-105"
          />
        </div>

        <p className="text-lg text-cinza-medium leading-relaxed">
          Magico. Incantevole. <strong>Indimenticabile!</strong>
        </p>

      </div>
    </section>
  );
}

export default memo(LoveCrochet);
