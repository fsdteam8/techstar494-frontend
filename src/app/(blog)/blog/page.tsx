import { Banner } from "@/components/shared/legalSection/Banner";
import FaqComponent from "@/components/shared/section/Faq/FAQComponent";
import React from "react";
import { BlogListing } from "./components/BlogListing";

export default function page() {
  return (
    <div className="space-y-12">
      <Banner
        title="Our Blog"
        description="Insights and Latest News from Cannabis Industry Experts"
        image="blog-banner.jpg"
      />

      {/* blogs seciton */}
      <BlogListing />

      {/* FAQ section */}
      <FaqComponent />
    </div>
  );
}
