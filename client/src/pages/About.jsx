import React from "react";

const ValueCard = ({ icon, title, text }) => (
  <div className="bg-background-alt p-6 rounded-lg border border-border text-center transform hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-xl">
    <div className="flex justify-center items-center w-16 h-16 mx-auto mb-4 bg-accent/10 text-accent rounded-full">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-text-header mb-2">{title}</h3>
    <p className="text-text-muted">{text}</p>
  </div>
);

const StatItem = ({ value, label }) => (
    <div className="text-center">
        <p className="text-4xl md:text-5xl font-extrabold text-primary">{value}</p>
        <p className="text-sm text-text-muted mt-1">{label}</p>
    </div>
);


export default function About() {
  return (
    <div className="py-16 md:py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-text-header mb-4">
            About <span className="text-primary">Swagat Grocery</span>
          </h1>
          <p className="text-lg text-text-body max-w-3xl mx-auto">
            Celebrating 80 Years of Excellence.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
                <h2 className="text-3xl font-bold text-text-header mb-4">Our Story</h2>
                <p className="text-text-body leading-relaxed mb-4">
                    Awarded by the Sharma family in 1943, Swagat Grocery began with a simple mission: to bring the taste of authentic Indian cuisine to homes in Vietnam. Through generations of dedication, we have grown from a small spice shop to a leading provider of high-quality Indian groceries and products.
                </p>
                <p className="text-text-body leading-relaxed">
                    Our commitment to purity, tradition, and customer satisfaction remains at the heart of everything we do. We source the finest ingredients and use time-honored recipes to ensure that every product we offer is a true reflection of India's rich culinary heritage.
                </p>
            </div>
            <div>
                 <h2 className="text-3xl font-bold text-text-header mb-4">Our Values</h2>
                <p className="text-text-body leading-relaxed">
                   Our core philosophy is simple: provide our customers with the best. This means sourcing directly from trusted farms, maintaining the highest standards of hygiene, and ensuring that our products are free from artificial additives. We believe in transparency and are proud to share our journey with you.
                </p>
            </div>
        </div>
        
        {/* Stats Section */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl py-12 mb-20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto px-4">
                <StatItem value="80+" label="Years of Experience" />
                <StatItem value="50K+" label="Happy Customers" />
                <StatItem value="5K+" label="Products" />
                <StatItem value="100%" label="Satisfaction" />
            </div>
        </div>

        {/* Why Choose Us Section */}
         <div className="bg-secondary text-white rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Why Choose Swagat Grocery?</h2>
            <p className="max-w-3xl mx-auto mb-8">
                We're more than just a grocery store; we're a bridge to authentic Indian culture and a partner in your culinary journey. Every product is chosen with care to meet our high standards.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div className="flex flex-col items-center">
                    <span className="text-4xl mb-2">🚚</span>
                    <h3 className="font-semibold">Fast Delivery</h3>
                </div>
                 <div className="flex flex-col items-center">
                    <span className="text-4xl mb-2">✅</span>
                    <h3 className="font-semibold">Quality Assured</h3>
                </div>
                 <div className="flex flex-col items-center">
                    <span className="text-4xl mb-2">📞</span>
                    <h3 className="font-semibold">24/7 Support</h3>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}