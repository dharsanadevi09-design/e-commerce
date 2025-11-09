import { useState, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext.jsx";
import { Link } from "react-router-dom";

const Products = () => {
  const { products, searchQuery } = useAppContext();
  
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(p => p.category || 'Uncategorized'))];
    return ['All', ...uniqueCategories.sort()];
  }, [products]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('');

  const filteredProducts = useMemo(() => {
    let list = products.filter(p => p.inStock);

    if (selectedCategory !== 'All') {
      list = list.filter(p => p.category === selectedCategory);
    }
    
    if (priceRange) {
        const [min, max] = priceRange.split('-').map(Number);
        list = list.filter(p => {
            if (max) {
                return p.offerPrice >= min && p.offerPrice <= max;
            }
            return p.offerPrice >= min;
        });
    }

    if (searchQuery) {
      list = list.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    return list;
  }, [products, searchQuery, selectedCategory, priceRange]);

  return (
    <div className="py-12 md:py-16">
      {/* Breadcrumbs */}
       <div className="bg-secondary">
            <div className="max-w-7xl mx-auto px-4 py-4 text-white">
                <h1 className="text-3xl font-bold">Our Products</h1>
                <div className="text-sm mt-1">
                    <Link to="/" className="hover:underline">Home</Link> / <span>Products</span>
                </div>
            </div>
       </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-64 lg:w-72 bg-background-alt p-6 rounded-lg border border-border self-start">
            <div className="mb-6">
                <h2 className="text-lg font-bold text-text-header mb-4">Categories</h2>
                <ul className="space-y-1">
                  {categories.map(category => (
                    <li key={category}>
                      <button
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-3 py-2 rounded-md transition-colors text-sm font-medium ${
                          selectedCategory === category
                            ? 'bg-primary/10 text-primary'
                            : 'text-text-body hover:bg-gray-100'
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
            </div>
            <div>
                <h2 className="text-lg font-bold text-text-header mb-4">Price Range</h2>
                <ul className="space-y-2">
                    <li><RadioInput name="price" value="" label="All" checked={priceRange === ''} onChange={setPriceRange} /></li>
                    <li><RadioInput name="price" value="0-500" label="₫0 - ₫500" checked={priceRange === '0-500'} onChange={setPriceRange} /></li>
                    <li><RadioInput name="price" value="500-1000" label="₫500 - ₫1,000" checked={priceRange === '500-1000'} onChange={setPriceRange} /></li>
                    <li><RadioInput name="price" value="1000-2000" label="₫1,000 - ₫2,000" checked={priceRange === '1000-2000'} onChange={setPriceRange} /></li>
                    <li><RadioInput name="price" value="2000-" label="Above ₫2,000" checked={priceRange === '2000-'} onChange={setPriceRange} /></li>
                </ul>
            </div>
          </aside>
          
          {/* Products Grid */}
          <main className="flex-1">
            <div className="mb-4 flex justify-between items-center">
                <p className="text-sm text-text-muted">Showing {filteredProducts.length} products</p>
                {/* Sorting dropdown can be added here */}
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-background-alt rounded-lg border border-border">
                <h3 className="text-xl font-semibold text-text-header">No Products Found</h3>
                <p className="text-text-muted mt-2">Try adjusting your filters or search query.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

const RadioInput = ({ name, value, label, checked, onChange }) => (
    <label className="flex items-center gap-2 cursor-pointer">
        <input 
            type="radio" 
            name={name} 
            value={value}
            checked={checked}
            onChange={(e) => onChange(e.target.value)}
            className="w-4 h-4 text-primary focus:ring-primary border-gray-300"
        />
        <span className="text-sm text-text-body">{label}</span>
    </label>
)

export default Products;