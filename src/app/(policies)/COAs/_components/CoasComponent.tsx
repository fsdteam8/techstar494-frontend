"use client";

import { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

// Add these type definitions
type Coa = {
  _id: string;
  productId: string;
  productName: string;
  batch: string;
  url: string;
  index: number;
};

type Category = {
  _id: string;
  categoryName: string;
  coas: Coa[];
};

type ApiResponse = {
  data: Category[];
};

export function CoasComponent() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(["Flower"])
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCoas();
  }, []);

  const fetchCoas = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/coas`
      );
      const data: ApiResponse = await response.json();
      setCategories(data.data);
    } catch (error) {
      console.error("Error fetching COAs:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (categoryName: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(categoryName)) {
      newExpanded.delete(categoryName);
    } else {
      newExpanded.add(categoryName);
    }
    setExpandedSections(newExpanded);
  };

  const handleDownload = (url: string, productName: string) => {
    const downloadUrl = url.replace("/upload/", "/upload/fl_attachment/");

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `${productName}-COA.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg text-gray-600">Loading COAs...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 container mt-16">
      {/* Header Section */}
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">
          Certificates of Analysis (COAs), the gold standard in the cannabis
          world and a testament to a product&apos;s potency and purity.
        </h1>
        <p className="text-gray-700 leading-relaxed">
          Provided by licensed analytical testing labs, COAs detail cannabinoid
          levels and test for pesticides, mold, microbials, and other
          contaminants. It is your guarantee that the product aligns with its
          advertised potency and is safe for consumption. Most trusted COAs as
          gospel. It&apos;s not just about ticking boxes; it&apos;s about a
          commitment to transparency and safety.
        </p>
      </div>

      {/* Categories */}
      <div className="space-y-4">
        {categories?.map((category) => {
          const isExpanded = expandedSections.has(category.categoryName);

          return (
            <div
              key={category._id}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              {/* Category Header */}
              <button
                onClick={() => toggleSection(category.categoryName)}
                className="w-full px-6 py-4 bg-[#f0edfa] hover:bg-purple-100 transition-colors duration-200 flex items-center justify-between"
              >
                <h2 className="text-xl font-semibold text-gray-900">
                  {category.categoryName}
                </h2>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-gray-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                )}
              </button>

              {/* Category Content */}
              {isExpanded && (
                <div className="p-6 bg-white">
                  {category.coas.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {category.coas.map((coa) => (
                        <div
                          key={`${coa.productId}-${coa.index}`}
                          className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1 min-w-0">
                              <h3 className="text-sm font-medium text-gray-900 truncate">
                                Certification of Analysis
                              </h3>
                              <p className="text-xs text-gray-600 mt-1 truncate">
                                {coa.productName}
                              </p>
                              <p className="text-xs text-gray-500 mt-1 truncate">
                                Batch: {coa.batch}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                handleDownload(coa.url, coa.productName)
                              }
                              className="ml-2 p-2 hover:bg-gray-200"
                            >
                              <Download className="w-4 h-4 text-gray-600" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      No certificates available for this category
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
