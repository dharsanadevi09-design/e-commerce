import { useAppContext } from "../context/AppContext";
import { formatVND } from "../utils/currency";
import { getImageUrl } from "../utils/config";

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, cartItems, navigate } = useAppContext();

  if (!product) return null;

  const handleCardClick = () => {
    navigate(`/product/${product.category.toLowerCase()}/${product._id}`);
    window.scrollTo(0, 0);
  };

  const handleCartInteraction = (e) => {
    e.stopPropagation();
  };

  const itemQuantity = cartItems?.[product._id] || 0;
  const hasOffer = product.price > product.offerPrice;

  return (
    <div
      onClick={handleCardClick}
      className="group bg-background-alt border border-border rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 w-full mx-auto cursor-pointer flex flex-col overflow-hidden"
    >
      {/* Product Image */}
      <div className="relative w-full h-48 sm:h-56 overflow-hidden bg-gray-100">
        <img
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          src={getImageUrl(product.image[0])}
          alt={product.name}
          loading="lazy"
        />
        {product.category === 'Best Seller' && (
             <div className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2.5 py-1 rounded">
                Best Seller
            </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col justify-between flex-grow text-center">
        <div>
          <h3 className="font-semibold text-text-header text-base truncate group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </div>

        <div className="mt-4 flex flex-col items-center justify-center">
          <div className="flex items-baseline gap-2">
            {hasOffer && (
              <p className="text-gray-400 text-sm line-through">{formatVND(product.price)}</p>
            )}
            <p className="text-primary text-lg font-bold">
              {formatVND(product.offerPrice)}
            </p>
          </div>

          <div className="mt-4" onClick={handleCartInteraction}>
            {itemQuantity === 0 ? (
              <button
                onClick={() => addToCart(product._id)}
                className="w-full px-4 py-2 border-2 border-primary text-primary font-bold rounded-md hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="Add to cart"
              >
                Add to Cart
              </button>
            ) : (
              <div className="flex items-center justify-center gap-2 bg-primary text-white rounded-md h-10 px-2 w-32">
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="w-8 h-8 flex items-center justify-center text-xl font-bold rounded-l-md hover:bg-primary-dark"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="text-base font-bold w-8 text-center">{itemQuantity}</span>
                <button
                  onClick={() => addToCart(product._id)}
                  className="w-8 h-8 flex items-center justify-center text-xl font-bold rounded-r-md hover:bg-primary-dark"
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
  );
};

export default ProductCard;