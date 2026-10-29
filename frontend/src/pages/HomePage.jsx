import React from 'react';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import FeaturedSection from '../components/home/FeaturedSection';
import NewArrivals from '../components/home/NewArrivals';
import BridalSection from '../components/home/BridalSection';
import BrandStory from '../components/home/BrandStory';
import ReviewsSection from '../components/home/ReviewsSection';
import PromoCTA from '../components/home/PromoCTA';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Jewelry Categories Grid */}
      <Categories />

      {/* 3. Featured Collection Section */}
      <FeaturedSection />

      {/* 4. New Arrivals Showcase */}
      <NewArrivals />

      {/* 5. Bridal Collection Showcase */}
      <BridalSection />

      {/* 6. Brand Story & Craftsmanship */}
      <BrandStory />

      {/* 7. Verified Customer Reviews */}
      <ReviewsSection />

      {/* 8. Promotional Call To Action */}
      <PromoCTA />
    </div>
  );
}

