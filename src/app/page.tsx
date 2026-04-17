import Hero from "@/components/sections/Hero";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import CategoryBrowse from "@/components/sections/CategoryBrowse";
import Newsletter from "@/components/sections/Newsletter";
import InstagramFeed from "@/components/sections/InstagramFeed";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <CategoryBrowse />
      <InstagramFeed />
      <Newsletter />
    </>
  );
}
