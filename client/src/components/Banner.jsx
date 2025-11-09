import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import your images from assets
import bannerBg from '../assets/images/banner_bg.jpg'; // A generic background image
import productImg1 from '../assets/images/product_mix.png';
import productImg2 from '../assets/images/product_spices.png';
import productImg3 from '../assets/images/product_tea.png';
import productImg4 from '../assets/images/product_flour.png';

const bannerData = {
    title: "GOLDEN WEEK, GOLDEN DEALS",
    subtitle: "CELEBRATING 80 YEARS OF VIETNAM NATIONAL DAY",
    date: "From 01/09 to 07/09/2025",
};

const products = [
    { img: productImg1, name: "Health Mix" },
    { img: productImg2, name: "Spices" },
    { img: productImg3, name: "Tea" },
    { img: productImg4, name: "Flour" },
];

const Banner = () => {
    const navigate = useNavigate();

    return (
        <div 
            className="w-full relative rounded-2xl overflow-hidden bg-cover bg-center text-white p-8 md:p-12 flex flex-col justify-center" 
            style={{ backgroundImage: `url(${bannerBg})`, minHeight: '400px' }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-red-600 opacity-80"></div>

            <div className="relative z-10 flex flex-col items-center text-center">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-wider">
                    {bannerData.title}
                </h1>
                <p className="text-lg sm:text-xl font-semibold mt-2">
                    {bannerData.subtitle}
                </p>
                <p className="mt-4 px-4 py-1 bg-white/20 rounded-full text-sm font-medium">
                    {bannerData.date}
                </p>
                
                {/* Product Images Section */}
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8 w-full max-w-4xl">
                    {products.map((product, index) => (
                        <div 
                            key={index} 
                            onClick={() => navigate('/products')}
                            className="group cursor-pointer flex flex-col items-center"
                        >
                            <div className="w-32 h-32 md:w-40 md:h-40 bg-white/90 rounded-lg flex items-center justify-center p-2 transform transition-transform duration-300 group-hover:scale-105 shadow-lg">
                                <img 
                                    src={product.img} 
                                    alt={product.name} 
                                    className="max-w-full max-h-full object-contain"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Banner;