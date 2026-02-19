/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "Jacika Rahmman",
    avatar: "/placeholder.svg?height=60&width=60",
    rating: 5,
    text: "Incredible service and top-notch quality! My custom piece from Shaker hit exceeded all expectations. Highly recommend for bespoke fashion.",
  },
  {
    id: 2,
    name: "Sarah Mitchell",
    avatar: "/placeholder.svg?height=60&width=60",
    rating: 5,
    text: "Gina's attention to detail is unmatched. The styling session transformed my wardrobe and boosted my confidence tremendously.",
  },
  {
    id: 3,
    name: "Emma Thompson",
    avatar: "/placeholder.svg?height=60&width=60",
    rating: 5,
    text: "Professional, creative, and absolutely stunning results. Every piece was perfectly tailored to my lifestyle and preferences.",
  },
  {
    id: 4,
    name: "Maria Rodriguez",
    avatar: "/placeholder.svg?height=60&width=60",
    rating: 5,
    text: "The personal styling experience was beyond my expectations. Gina truly understands how to bring out the best in every client.",
  },
  {
    id: 5,
    name: "Lisa Chen",
    avatar: "/placeholder.svg?height=60&width=60",
    rating: 5,
    text: "From consultation to final fitting, everything was seamless. The quality and craftsmanship are absolutely exceptional.",
  },
  {
    id: 6,
    name: "Amanda Foster",
    avatar: "/placeholder.svg?height=60&width=60",
    rating: 5,
    text: "Working with Gina was a game-changer. Her expertise in color and style helped me discover a whole new version of myself.",
  },
];

export function TestimonialsSection() {
  const swiperRef = useRef<any>(null);

  return (
    <section className="container mt-16 relative">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-cinzel font-bold text-gray-900 mb-4 tracking-wide">
          VOICES OF ELEGANCE AND GRATITUDE
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Discover what our clients say about their styling with Gina Faye. Each
          story reflects the best connection, meaning, and joy our creations
          bring to their lives.
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute top-[60%] left-0 right-0 transform -translate-y-1/2 z-10 flex justify-between pointer-events-none">
        <button 
          className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors pointer-events-auto -ml-4"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Previous testimonials"
        >
          <ChevronLeft className="w-5 h-5 text-purple-600" />
        </button>
        <button 
          className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors pointer-events-auto -mr-4"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Next testimonials"
        >
          <ChevronRight className="w-5 h-5 text-purple-600" />
        </button>
      </div>

      <div className="mb-8">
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
            bulletActiveClass: "swiper-pagination-bullet-active !bg-purple-600",
          }}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="testimonials-swiper"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              {/* Speech bubble card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative">
                {/* Avatar */}
                <div className="flex justify-center mb-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                    />
                    <AvatarFallback className="bg-purple-100 text-purple-600 font-semibold">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </div>

                {/* Star rating */}
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="text-gray-700 text-sm leading-relaxed text-center mb-4">
                  {testimonial.text}
                </p>

                {/* Name */}
                <p className="text-center font-medium text-gray-900 text-sm">
                  {testimonial.name}
                </p>

                {/* Speech bubble tail */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-4 h-4 bg-white border-l border-b border-gray-100 rotate-45"></div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .testimonials-swiper .swiper-pagination {
          position: static !important;
          margin-top: 2rem;
        }
        .testimonials-swiper .swiper-pagination-bullet {
          margin: 0 4px !important;
          transition: background-color 0.3s ease;
        }
      `}</style>
    </section>
  );
}