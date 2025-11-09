import React from "react";
import { useAppContext } from "../context/AppContext";
import { formatVND } from "../utils/currency";
import { getImageUrl } from "../utils/config";
import { Link } from "react-router-dom";

const Cart = () => {
    const { 
        products, 
        cartItems, 
        removeFromCart, 
        totalCartAmount,
        navigate,
        updateCartItem
    } = useAppContext();

    const cartSubtotal = totalCartAmount();
    // Assuming a fixed shipping fee for now as in the screenshot
    const shippingFee = cartSubtotal > 0 ? 300 : 0; 
    const totalAmount = cartSubtotal + shippingFee;
    
    const cartArray = Object.keys(cartItems)
        .map(itemId => {
            const product = products.find(p => p._id === itemId);
            if (product && cartItems[itemId] > 0) {
                return { ...product, quantity: cartItems[itemId] };
            }
            return null;
        })
        .filter(Boolean);

    if (cartArray.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold mb-4">Your Shopping Cart is Empty</h2>
                <button 
                    onClick={() => navigate('/products')}
                    className="px-6 py-2 bg-primary text-white font-semibold rounded-md hover:bg-primary-dark transition-colors"
                >
                    Continue Shopping
                </button>
            </div>
        )
    }

    return (
        <div className="py-12 md:py-16 bg-background">
            <div className="max-w-6xl mx-auto px-4">
                <div className="bg-secondary py-4 text-center text-white mb-8">
                    <h1 className="text-2xl font-bold">SHOPPING CART</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {/* Cart Items Table */}
                    <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md border border-border">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-border">
                                        <th className="py-3 font-semibold text-text-header">PRODUCT INFORMATION</th>
                                        <th className="py-3 font-semibold text-text-header text-center">UNIT PRICE</th>
                                        <th className="py-3 font-semibold text-text-header text-center">QUANTITY</th>
                                        <th className="py-3 font-semibold text-text-header text-center">TOTAL AMOUNT</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cartArray.map(item => (
                                        <tr key={item._id} className="border-b border-border">
                                            <td className="py-4">
                                                <div className="flex items-center gap-4">
                                                    <img src={getImageUrl(item.image[0])} alt={item.name} className="w-20 h-20 object-contain rounded-md border p-1" />
                                                    <div>
                                                        <p className="font-semibold text-text-header">{item.name}</p>
                                                        <button onClick={() => removeFromCart(item._id, true)} className="text-red-500 text-xs hover:underline">Remove</button>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 text-center">{formatVND(item.offerPrice)}</td>
                                            <td className="py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button onClick={() => removeFromCart(item._id)} className="w-6 h-6 border rounded-md">-</button>
                                                    <span>{item.quantity}</span>
                                                    <button onClick={() => updateCartItem(item._id, item.quantity + 1)} className="w-6 h-6 border rounded-md">+</button>
                                                </div>
                                            </td>
                                            <td className="py-4 text-center font-semibold">{formatVND(item.offerPrice * item.quantity)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-white p-6 rounded-lg shadow-md border border-border">
                        <h2 className="text-xl font-bold text-text-header mb-4 border-b pb-3">ORDER SUMMARY</h2>
                        <div className="space-y-3 text-text-muted">
                            <div className="flex justify-between"><span>Subtotal</span> <span className="font-semibold text-text-header">{formatVND(cartSubtotal)}</span></div>
                            <div className="flex justify-between"><span>Shipping Fee</span> <span className="font-semibold text-text-header">{formatVND(shippingFee)}</span></div>
                            <div className="flex justify-between font-bold text-lg text-text-header border-t pt-3 mt-3"><span>TOTAL</span> <span>{formatVND(totalAmount)}</span></div>
                        </div>
                        <p className="text-xs text-text-muted mt-4">Shipping charges are set for demonstration. Final charges will be calculated at checkout.</p>
                        
                        <div className="mt-6">
                            <button onClick={() => navigate('/add-address')} className="w-full py-3 bg-accent text-white font-bold rounded-md hover:bg-accent-dark transition-colors">
                                Pay Now
                            </button>
                            <Link to="/products" className="block text-center mt-4 text-primary hover:underline">
                                Continue shopping
                            </Link>
                        </div>

                         <div className="mt-8">
                            <h3 className="font-bold mb-2">PROMOTION FOR YOU</h3>
                             <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-3 text-sm rounded-r-lg">
                                <p><span className="font-bold">Free Shipping</span> for orders from ₫110,000</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;