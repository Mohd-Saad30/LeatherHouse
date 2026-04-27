
import Hero from '../components/Hero';
import ProductList from '../components/ProductList';

const HomePage = () => {
  return (
    <div className="pt-20 bg-black min-h-screen">
      <Hero />
      <div id="shop" className="bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <h2 className="text-3xl font-serif text-amber-50 mb-2">Our Collection</h2>
          <p className="text-zinc-400">Discover premium craftsmanship.</p>
        </div>
        <ProductList />
      </div>
    </div>
  );
};

export default HomePage;
