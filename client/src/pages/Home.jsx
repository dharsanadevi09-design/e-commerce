import React from "react";
import Banner from "@/components/Banner";
import BestSeller from "@/components/BestSeller";
import TrustBadges from "@/components/TrustBadges";

const Home = () => {
  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <section className="mt-6">
        <Banner />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Best Seller Products Section */}
        <BestSeller />
      </div>

      {/* Trust Badges Section */}
      <TrustBadges />
    </div>
  );
};

export default Home;