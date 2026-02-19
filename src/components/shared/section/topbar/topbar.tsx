"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function TopbarCarousel() {
  const { data: promotions } = useQuery({
    queryKey: ["get-promotions"],
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/promotions`
      );
      const data = res.json();
      return data;
    },
  });

  const allPromotions = promotions?.data
    ? [...promotions.data, ...promotions.data, ...promotions.data]
    : [];

  return (
    <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-0 overflow-hidden relative">
      <div className="flex items-center justify-between px-4 py-2">
        {/* Scrolling Content Container */}
        <div className="flex-1 overflow-hidden relative">
          <ul className="flex animate-scroll-mobile sm:animate-scroll-desktop whitespace-nowrap">
            {allPromotions?.map((content: { _id: string; title: string }) => (
              <li
                key={content._id}
                className="text-xs sm:text-sm font-medium list-disc mr-10 flex items-center gap-2"
              >
                <div className="h-2 w-2 rounded-full bg-white"></div>
                <h1>{content.title}</h1>
              </li>
            ))}

            <Link href={"/products"}>
              <button className="flex items-center bg-white py-1 px-3 rounded-3xl text-purple-600">
                Products <ArrowRight />
              </button>
            </Link>
          </ul>
        </div>
      </div>

      {/* Gradient Overlays for smooth edges */}
      <div className="absolute left-0 top-0 bottom-0 w-4 sm:w-8 bg-gradient-to-r from-purple-600 to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-4 sm:w-8 bg-gradient-to-l from-purple-700 to-transparent pointer-events-none z-10" />
    </div>
  );
}
