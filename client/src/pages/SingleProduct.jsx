import { useEffect, useState, useMemo } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { formatVND } from "../utils/currency";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";
import { generateProductStructuredData } from "../utils/structuredData";
import { getImageUrl } from "../utils/config";
import toast from "react-hot-toast";

const SingleProduct = () => {
  const { products, navigate, addToCart, cartItems, removeFromCart } = useAppContext();
  const { id } = useParams();
  
  const product = useMemo(() => products.find((p) => p._id === id), [products, id]);
  
  const [thumbnail, setThumbnail] = useState(null);

  useEffect(() => {
    if (product?.image?.[0]) {
      setThumbnail(product.image[0]);
    }
  }, [product]);
  
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(p => p.category === product.category && p._id !== product._id && p.inStock)
      .slice(0, 4); // Show 4 related products
  }, [products, product]);

  // SEO and Structured Data
  const productStructuredData = useMemo(() => product ? generateProductStructuredData(product) : null, [product]);
  const seoProps = useMemo(() => product ? {
    title: `${product.name} | Swagat Grocery`,
    description: Array.isArray(product.description) ? product.description.join(' ') : product.description,
    keywords: `${product.name}, ${product.category}, buy online, Swagat Grocery`,
  } : {}, [product]);

  useEffect(() => {
    if (!productStructuredData) return;
    const scriptId = 'product-structured-data';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(productStructuredData);
  }, [productStructuredData]);

  if (!product) {
    // You can add a nice loading skeleton here later
    return <div className="text-center py-40 font-semibold">Loading product details...</div>;
  }
  
  const handleAddToCart = () => {
    addToCart(product._id);
  }

  const itemQuantity = cartItems?.[product._id] || 0;
  const hasOffer = product.price > product.offerPrice;

  return (
    <div className="py-12 md:py-16 bg-background">
      <SEO {...seoProps} />
      <div className="max-w-6xl mx-auto px-4">
        {/* Breadcrumbs */}
        <div className="text-sm text-text-muted mb-6">
          <Link to="/" className="hover:text-primary">Home</Link> / 
          <Link to="/products" className="hover:text-primary"> Products</Link> / 
          <Link to={`/products/${product.category.toLowerCase()}`} className="hover:text-primary"> {product.category}</Link> / 
          <span className="text-text-body font-medium"> {product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-3 justify-center md:justify-start">
              {product.image?.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setThumbnail(image)}
                  className={`w-20 h-20 rounded-lg overflow-hidden cursor-pointer border-2 ${thumbnail === image ? 'border-primary' : 'border-border'} transition-all`}
                >
                  <img src={getImageUrl(image)} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-contain" />
                </div>
              ))}
            </div>
            <div className="flex-1 rounded-xl overflow-hidden border border-border bg-white">
              <img src={getImageUrl(thumbnail)} alt={product.name} className="w-full h-full object-contain" />
            </div>
          </div>

          {/* Product Details */}
          <div>
            <span className="text-xs font-bold uppercase text-text-muted tracking-wider">{product.category}</span>
            <h1 className="text-3xl md:text-4xl font-bold text-text-header mt-1">{product.name}</h1>
            
            <p className={`mt-4 font-semibold ${product.inStock ? "text-green-600" : "text-red-500"}`}>{product.inStock ? "In Stock" : "Out of Stock"}</p>

            <div className="mt-4 flex items-baseline gap-3">
              <p className="text-3xl font-bold text-primary">{formatVND(product.offerPrice)}</p>
              {hasOffer && <p className="text-xl text-text-muted line-through">{formatVND(product.price)}</p>}
            </div>

            <div className="mt-6">
              <div className="prose text-text-body max-w-none">
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  {Array.isArray(product.description) ? (
                    product.description.map((desc, index) => <li key={index}>{desc}</li>)
                  ) : (
                    <li>{product.description || 'No description available'}</li>
                  )}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
                {itemQuantity === 0 ? (
                    <button
                        onClick={handleAddToCart}
                        className="w-full sm:w-auto flex-1 py-3 px-8 bg-primary text-white font-bold rounded-md hover:bg-primary-dark transition-colors"
                        disabled={!product.inStock}
                    >
                        Add to Cart
                    </button>
                ) : (
                    <div className="flex items-center justify-center gap-2 bg-primary text-white rounded-md h-12 px-4">
                        <button
                        onClick={() => removeFromCart(product._id)}
                        className="w-8 h-8 flex items-center justify-center text-2xl font-bold rounded-md hover:bg-primary-dark"
                        aria-label="Decrease quantity"
                        >
                        −
                        </button>
                        <span className="text-lg font-bold w-10 text-center">{itemQuantity}</span>
                        <button
                        onClick={() => addToCart(product._id)}
                        className="w-8 h-8 flex items-center justify-center text-2xl font-bold rounded-md hover:bg-primary-dark"
                        aria-label="Increase quantity"
                        >
                        +
                        </button>
                    </div>
                )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20 md:mt-24">
           <div className="max-w-6xl mx-auto px-4">
                <div className="border-t border-border pt-12">
                    <h2 className="text-2xl font-bold text-text-header mb-6">Related Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((p) => <ProductCard key={p._id} product={p} />)}
                    </div>
                </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default SingleProduct;