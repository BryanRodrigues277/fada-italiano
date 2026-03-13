export default function Footer() {
  return (
    <footer className="bg-cinza-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-lg font-bold mb-4">
            E-book Digitale Amigurumi Fate Incantate
          </h3>

          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-6 text-sm">
            <p className="flex items-center gap-2">
              ✓ Pagamento protetto al 100%
            </p>
            <p className="flex items-center gap-2">
              ✓ Dati protetti
            </p>
            <p className="flex items-center gap-2">
              ✓ Garanzia di 7 giorni
            </p>
          </div>

          <p className="text-sm opacity-80 mb-2">
            © 2025 E-book Amigurumi Fate Incantate. Tutti i diritti riservati.
          </p>

          <p className="text-xs opacity-70">
            Questo prodotto è commercializzato con garanzia tramite una piattaforma di pagamento sicura.
          </p>

        </div>
      </div>
    </footer>
  );
}
