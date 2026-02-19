"use client";
import { useProductFilterState } from "@/zustand/products/productFilter";
import Image from "next/image";
import Link from "next/link";

const experiences = [
  {
    title: "Relaxing",
    image: "/ex-card-5.jpg",
  },
  {
    title: "Energizing",
    image: "/ex-card-2.jpg",
  },
  {
    title: "Creative",
    image: "/ex-card-3.jpg",
  },
  {
    title: "Social",
    image: "/ex-card-4.jpg",
  },
  {
    title: "Sleep",
    image: "/ex-card-1.jpg",
  },
  {
    title: "Happy",
    image: "/ex-card-6.jpg",
  },
];

export default function ExperienceSelector() {
  const { setExperience } = useProductFilterState();

  return (
    <div className=" container mx-auto -mt-32 z-30">
      <div className="bg-white rounded-lg p-6 relative">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 tracking-wide font-cinzel">
          CHOOSE YOUR EXPERIENCE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((experience, index) => (
            <Link
              key={index}
              href={`/products`}
              onClick={() => setExperience(experience.title)}
            >
              <div className="relative group cursor-pointer overflow-hidden rounded-lg aspect-[4/2] shadow-lg hover:shadow-xl transition-shadow duration-300">
                <Image
                  src={experience.image}
                  alt={experience.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl md:text-2xl font-semibold">
                    {experience.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
