import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useAddress } from "../context/AddressContext";
import { Link } from "react-router-dom";
import { formatVND } from "../utils/currency";
import { getImageUrl } from "../utils/config";
import toast from "react-hot-toast";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const OrderSummary = () => {
    const { products, cartItems, totalCartAmount } = useAppContext();
    const cartSubtotal = totalCartAmount();
    const shippingFee = cartSubtotal > 0 ? 300 : 0;
    const total = cartSubtotal + shippingFee;

    const cartArray = Object.keys(cartItems)
        .map(itemId => {
            const product = products.find(p => p._id === itemId);
            if (product && cartItems[itemId] > 0) {
                return { ...product, quantity: cartItems[itemId] };
            }
            return null;
        })
        .filter(Boolean);

    return (
        <div className="bg-background-alt p-6 rounded-lg border border-border">
            <h2 className="text-xl font-bold text-text-header mb-4">Order Summary</h2>
            <div className="space-y-3">
                {cartArray.map(item => (
                    <div key={item._id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <img src={getImageUrl(item.image[0])} alt={item.name} className="w-12 h-12 object-contain rounded border p-1" />
                            <div>
                                <p className="text-sm font-semibold text-text-header">{item.name}</p>
                                <p className="text-xs text-text-muted">Qty: {item.quantity}</p>
                            </div>
                        </div>
                        <p className="text-sm font-semibold">{formatVND(item.offerPrice * item.quantity)}</p>
                    </div>
                ))}
            </div>
            <div className="border-t border-border mt-4 pt-4 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-text-muted">Subtotal</span> <span className="font-semibold">{formatVND(cartSubtotal)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-text-muted">Shipping</span> <span className="font-semibold">{formatVND(shippingFee)}</span></div>
                <div className="flex justify-between text-lg font-bold"><span >Total</span> <span>{formatVND(total)}</span></div>
            </div>
        </div>
    );
};


export default function Address() {
  const { address, updateAddress } = useAddress();
  const { axios, navigate, totalCartAmount, cartItems } = useAppContext();
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  
  const cartSubtotal = totalCartAmount();
  const shippingFee = cartSubtotal > 0 ? 300 : 0;
  const total = cartSubtotal + shippingFee;

  const handleChange = (e) => {
    updateAddress(e.target.name, e.target.value);
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = () => {
    const requiredFields = ["firstname", "lastname", "email", "street", "city", "phone"];
    let errs = {};
    requiredFields.forEach((field) => {
      if (!address[field]) {
        errs[field] = `This field is required`;
      }
    });
    if (address.email && !emailRegex.test(address.email)) {
      errs.email = "Invalid email format";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const placeOrder = async () => {
      // Logic from old cart page to create order payload
      const cartArray = Object.keys(cartItems).map(itemId => ({ product: itemId, quantity: cartItems[itemId] }));

      // Here you would call your backend endpoint to place the order
      // For now, let's just simulate it.
      setLoading(true);
      try {
          // You should have a backend endpoint like this
          // const { data } = await axios.post("/api/order/cod", { items: cartArray, address });
          
          // Simulating success
          await new Promise(resolve => setTimeout(resolve, 1500));
          toast.success("Order placed successfully!");
          navigate('/my-orders');

      } catch (error) {
          toast.error("Failed to place order. Please try again.");
      } finally {
          setLoading(false);
      }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fill all required fields correctly.");
      return;
    };
    
    // In a real app, you might save the address first, then place order
    await placeOrder();
  };

  return (
    <div className="py-12 md:py-16">
        <div className="bg-secondary">
             <div className="max-w-6xl mx-auto px-4 py-4 text-white">
                <h1 className="text-3xl font-bold">Checkout</h1>
                <div className="text-sm mt-1">
                    <Link to="/" className="hover:underline">Home</Link> / <Link to="/cart" className="hover:underline">Shopping Cart</Link> / <span>Checkout</span>
                </div>
            </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 mt-8">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* Shipping Information */}
                <div className="bg-background-alt p-6 rounded-lg border border-border">
                    <h2 className="text-xl font-bold text-text-header mb-4">Shipping Information</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <InputField name="firstname" label="Full Name*" value={address.firstname} onChange={handleChange} error={errors.firstname} className="sm:col-span-2" />
                        <InputField name="email" label="Email Address*" type="email" value={address.email} onChange={handleChange} error={errors.email} />
                        <InputField name="phone" label="Phone Number*" type="tel" value={address.phone} onChange={handleChange} error={errors.phone} />
                        <InputField name="street" label="Street Address*" value={address.street} onChange={handleChange} error={errors.street} className="sm:col-span-2" />
                        <InputField name="city" label="City*" value={address.city} onChange={handleChange} error={errors.city} />
                         <InputField name="state" label="State/District" value={address.state} onChange={handleChange} error={errors.state} />
                    </div>
                </div>

                {/* Order Summary & Payment */}
                <div className="space-y-6">
                    <OrderSummary />
                    <div className="bg-background-alt p-6 rounded-lg border border-border">
                         <h2 className="text-xl font-bold text-text-header mb-4">Payment Method</h2>
                         <div className="space-y-3">
                             <PaymentOption value="COD" label="Cash on Delivery" checked={paymentMethod === 'COD'} onChange={setPaymentMethod} />
                             <PaymentOption value="Bank" label="Bank Transfer" checked={paymentMethod === 'Bank'} onChange={setPaymentMethod} />
                             <PaymentOption value="Card" label="Credit/Debit Card" checked={paymentMethod === 'Card'} onChange={setPaymentMethod} />
                         </div>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full p-3 bg-primary text-white font-bold rounded-md text-lg hover:bg-primary-dark transition-colors disabled:opacity-50"
                    >
                        {loading ? "Placing Order..." : "Place Order"}
                    </button>
                </div>
            </form>
        </div>
    </div>
  );
}

const InputField = ({ name, label, value, onChange, error, type = 'text', className = '' }) => (
    <div className={className}>
      <label className="block text-sm font-medium text-text-header mb-1">{label}</label>
      <input name={name} type={type} value={value} onChange={onChange} className={`w-full p-2 border rounded-md ${error ? 'border-red-500' : 'border-border'}`} />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
);

const PaymentOption = ({ value, label, checked, onChange }) => (
    <label className="flex items-center gap-3 p-3 border border-border rounded-md cursor-pointer hover:bg-gray-50">
        <input type="radio" name="payment" value={value} checked={checked} onChange={(e) => onChange(e.target.value)} className="w-4 h-4 text-primary focus:ring-primary"/>
        <span className="font-medium text-sm">{label}</span>
    </label>
)