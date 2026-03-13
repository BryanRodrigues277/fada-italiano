import { memo } from 'react';

const recipes = [
  { name: 'Fata', highlight: 'Incantata', image: 'https://image2url.com/r2/default/images/1770723534750-52585726-3bd0-467e-9af6-e925b2682020.jpg' },
  { name: 'Fata', highlight: 'del Bosco', image: 'https://image2url.com/r2/default/images/1770723553375-f48b5b38-4672-4eb8-9594-3e86bd03f909.jpg' },
  { name: 'Fata', highlight: 'Radiosa', image: 'https://image2url.com/r2/default/images/1770723595848-bbf58bfb-d409-4914-9e32-85450aca5249.jpg' },
  { name: 'Fata', highlight: 'dei Fiori', image: 'https://image2url.com/r2/default/images/1770723711444-94d06a06-5a58-4163-b260-99aaebfabe5f.jpg' },
  { name: 'Fata', highlight: 'Mistica', image: 'https://image2url.com/r2/default/images/1770723752999-c87693bc-92e2-40e7-bf44-d2d40b19713b.jpg' },
  { name: 'Fata', highlight: 'della Natura', image: 'https://image2url.com/r2/default/images/1770723861221-f00696e4-857d-442f-a944-12de1ad7f4e4.webp' },
  { name: 'Fata', highlight: 'Celestiale', image: 'https://image2url.com/r2/default/images/1770723898503-262fc455-2b99-4d99-8ab1-11384e86f832.avif' },
  { name: 'Fata', highlight: 'del Giardino', image: 'https://image2url.com/r2/default/images/1770723936959-1439f594-b496-4d73-ac74-1830b0d8bf78.webp' },
  { name: 'Fata', highlight: 'Stellata', image: 'https://image2url.com/r2/default/images/1770723978054-749222e7-bfa7-41a0-a8c9-a927b59f3703.webp' },
];

function Gallery() {
  return (
    <section className="py-20 px-5 bg-gradient-to-b from-[#E3F2FD] to-bege-light">
      <div className="container mx-auto max-w-6xl">
        <h2
          className="text-[32px] font-bold text-center mb-12"
          style={{
            background: 'linear-gradient(135deg, #2196F3, #1976D2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Scopri gli schemi che riceverai!
        </h2>


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {recipes.map((recipe, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl hover:shadow-azul-primary/25 transition-all duration-300 hover:-translate-y-2"
            >
              <img
                src={recipe.image}
                alt={`${recipe.name} ${recipe.highlight}`}
                loading="lazy"
                className="w-full aspect-square object-cover rounded-xl mb-3"
              />

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Gallery);
