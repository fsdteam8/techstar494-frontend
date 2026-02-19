"use client";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import type { Swiper as SwiperType } from "swiper";
import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useProductFilterState } from "@/zustand/products/productFilter";
import Link from "next/link";

interface ICategory {
  _id: string;
  image: string;
  categoryName: string;
  categoryIcon: string;
}

// Skeleton Loader Component
const SkeletonSlide = () => (
  <div className="px-2 pb-10">
    <div className="relative group rounded-lg cursor-pointer min-w-[250px] h-[300px] shadow-lg bg-gray-200 animate-pulse flex-shrink-0">
      {/* Skeleton for image */}
      <div className="absolute inset-0 bg-gray-300 rounded-lg"></div>
      
      {/* Skeleton for title */}
      <div className="absolute bottom-14 left-[35%] z-10 flex">
        <div className="h-7 w-24 bg-gray-400 rounded"></div>
      </div>

      {/* Skeleton for icon */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-50 -mb-10">
        <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center shadow-lg"></div>
      </div>
    </div>
  </div>
);

export default function FeaturedCollection() {
  const swiperRef = useRef<SwiperType | null>(null);
  const { setCategory } = useProductFilterState();

  const { data: allCategory = [], isLoading } = useQuery({
    queryKey: ["all-category"],
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/category`
      );
      const data = res.json();
      return data;
    },
  });

  return (
    <div className="container mx-auto">
      <div className="bg-white p-6 rounded-lg mt-16 relative">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-black font-cinzel">
          FEATURED COLLECTION
        </h2>

        {/* Navigation Buttons - Only show when not loading */}
        {!isLoading && (
          <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 z-10 flex justify-between pointer-events-none">
            <button
              className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors pointer-events-auto -ml-4"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6 text-purple-600" />
            </button>
            <button
              className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors pointer-events-auto -mr-4"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6 text-purple-600" />
            </button>
          </div>
        )}

        <div className="mb-8">
          {isLoading ? (
            // Show skeleton loader while loading
            <Swiper
              modules={[Pagination]}
              spaceBetween={32}
              slidesPerView={1}
              pagination={{
                clickable: true,
                bulletClass: "swiper-pagination-bullet !w-2 !h-2 !bg-gray-300",
                bulletActiveClass:
                  "swiper-pagination-bullet-active !bg-purple-600",
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  spaceBetween: 24,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 24,
                },
                1024: {
                  slidesPerView: 4,
                  spaceBetween: 24,
                },
              }}
              className="featured-collection-swiper"
            >
              {[...Array(4)].map((_, index) => (
                <SwiperSlide key={index}>
                  <SkeletonSlide />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            // Show actual content when data is loaded
            <Swiper
              modules={[Pagination, Navigation]}
              spaceBetween={32}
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
                  spaceBetween: 24,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 24,
                },
                1024: {
                  slidesPerView: 4,
                  spaceBetween: 24,
                },
              }}
              className="featured-collection-swiper"
            >
              {allCategory.data?.map((collection: ICategory) => (
                <SwiperSlide key={collection?._id}>
                  <Link
                    href={"/products"}
                    onClick={() => setCategory(collection._id)}
                  >
                    <div className="px-2 pb-10">
                      <div className="relative group rounded-lg cursor-pointer min-w-[250px] h-[300px] shadow-lg hover:shadow-xl transition-all duration-300 flex-shrink-0">
                        <Image
                          src={collection.image || "/placeholder.svg"}
                          alt={collection.categoryName || "Category image"}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105 rounded-lg"
                        />
                        <div className="absolute inset-0" />

                        {/* Title */}
                        <div className="absolute bottom-14 left-[35%] z-10 flex">
                          <h3 className="text-white text-2xl font-semibold">
                            {collection.categoryName}
                          </h3>
                        </div>

                        {/* Icon */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-50 -mb-10">
                          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                            <Image
                              src={collection?.categoryIcon || "/placeholder.svg"}
                              alt={collection.categoryName || "Category icon"}
                              width={1000}
                              height={1000}
                              className="w-8 h-8 transition-transform duration-300"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        <style jsx global>{`
          .featured-collection-swiper .swiper-pagination {
            position: static !important;
            margin-top: 2rem;
          }
          .featured-collection-swiper .swiper-pagination-bullet {
            margin: 0 4px !important;
            transition: background-color 0.3s ease;
          }
        `}</style>
      </div>
    </div>
  );
}