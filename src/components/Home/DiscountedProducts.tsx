/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useRef } from "react";
import ProductCard from "../shared/cards/product-card";
import { useQuery } from "@tanstack/react-query";
import ProductSkeleton from "../shared/cards/product-skeleton";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DiscountedProducts = () => {
  const swiperRef = useRef<any>(null);
  const { data = [], isLoading } = useQuery({
    queryKey: ["popular-products"],
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/products`
      );
      const data = await res.json();
      return data;
    },
  });

  if (isLoading)
    return (
      <div className="container mt-16">
        <div className=" bg-white p-6 rounded-lg">
          <div className=" mb-12 flex items-center justify-between">
            <div className="hidden lg:block"></div>
            <h2 className="text-2xl md:text-4xl font-bold text-center tracking-wide font-cinzel">
              Most popular
            </h2>

            <Link href={"/products"}>
              <button className="text-purple-500">See All</button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        </div>
      </div>
    );

  return (
    <div className="container mt-16">
      <div className=" bg-white p-6 rounded-lg relative">
        <div className=" mb-12 flex items-center justify-between">
          <div className="hidden lg:block"></div>
          <h2 className="text-2xl md:text-4xl font-bold text-center tracking-wide font-cinzel">
            Discounted Products
          </h2>

          <Link href={"/products"}>
            <button className="text-purple-500">See All</button>
          </Link>
        </div>

        {/* Navigation Buttons */}
        <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 z-10 flex justify-between pointer-events-none">
          <button 
            className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors pointer-events-auto -ml-4"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous products"
          >
            <ChevronLeft className="w-5 h-5 text-purple-600" />
          </button>
          <button 
            className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors pointer-events-auto -mr-4"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next products"
          >
            <ChevronRight className="w-5 h-5 text-purple-600" />
          </button>
        </div>

        <div className="mb-8">
          <Swiper
            modules={[Pagination, Navigation]}
            spaceBetween={25}
            slidesPerView={1}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet !w-2 !h-2 !bg-gray-300",
              bulletActiveClass:
                "swiper-pagination-bullet-active !bg-purple-600",
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 4,
              },
            }}
            className="popular-products-swiper"
          >
            {data?.data?.map((product: any) => (
              <SwiperSlide key={product._id}>
                <div>
                  <ProductCard data={product} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <style jsx global>{`
          .popular-products-swiper .swiper-pagination {
            position: static !important;
            margin-top: 2rem;
          }
          .popular-products-swiper .swiper-pagination-bullet {
            margin: 0 4px !important;
            transition: background-color 0.3s ease;
          }
        `}</style>
      </div>
    </div>
  );
};

export default DiscountedProducts;