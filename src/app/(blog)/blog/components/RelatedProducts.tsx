/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import ProductSkeleton from "@/components/shared/cards/product-skeleton";
import ProductCard from "@/components/shared/cards/product-card";

const RelatedProducts = () => {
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
        <div>
          <div className=" mb-12 flex items-center justify-between">
            <div className="hidden lg:block"></div>
            <h2 className="text-2xl md:text-4xl font-bold text-center tracking-wide font-cinzel">
              Related Products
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
      <div>
        <div className=" mb-12 flex items-center justify-between">
          <div className="hidden lg:block"></div>
          <h2 className="text-2xl md:text-4xl font-bold text-center tracking-wide font-cinzel">
            Related Products
          </h2>

          <Link href={"/products"}>
            <button className="text-purple-500">See All</button>
          </Link>
        </div>

        <div className="mb-8">
          <Swiper
            modules={[Pagination]}
            spaceBetween={25}
            slidesPerView={1}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet !w-2 !h-2 !bg-gray-300",
              bulletActiveClass: "swiper-pagination-bullet-active !bg-purple-600",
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

export default RelatedProducts;