"use client";

import { X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useProductFilterState } from "@/zustand/products/productFilter";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ICategory {
  _id: string;
  categoryName: string;
  categoryIcon: string;
}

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

const dosageData = [
  {
    image: "/icons/low.svg",
    title: "Low Potency",
  },
  {
    image: "/icons/medium.svg",
    title: "Medium Potency",
  },
  {
    image: "/icons/high.svg",
    title: "High Potency",
  },
];

export function CategoryModal({ isOpen, onClose }: CategoryModalProps) {
  const {
    category,
    setCategory,
    experience,
    setExperience,
    dosage,
    setDosage,
  } = useProductFilterState();
  const [step, setStep] = useState(1);

  const { data: allCategory = [] } = useQuery({
    queryKey: ["all-category"],
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/category`
      );
      const data = res.json();
      return data;
    },
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50">
      {step === 1 && (
        <div className="bg-white rounded-2xl p-8 w-full max-w-md relative lg:max-w-5xl ">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>

          {/* Title */}
          <h2 className="text-lg font-medium text-center mb-8 text-gray-900">
            Which category are you interested in?
          </h2>

          {/* Category Grid */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {experiences.map((item) => (
              <button
                key={item.title}
                onClick={() => setExperience(item.title)}
                className={`
                px-4 py-6 h-40 flex flex-col items-center justify-center rounded-xl transition-all duration-200 gap-2
                ${
                  experience === item.title
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700"
                }
              `}
              >
                <Image
                  src={item.image}
                  alt="category.png"
                  width={1000}
                  height={1000}
                  className="h-24 w-24 rounded-lg"
                />
                <span className="text-sm font-medium">{item.title}</span>
              </button>
            ))}
          </div>

          {/* Next Button */}
          <div className="text-center">
            <button
              className="bg-primary text-white py-2 px-10 rounded-md font-medium"
              onClick={() => setStep(2)}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white rounded-2xl p-8 w-full max-w-md relative lg:max-w-5xl ">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>

          {/* Title */}
          <h2 className="text-lg font-medium text-center mb-8 text-gray-900">
            Which category are you interested in?
          </h2>

          {/* Category Grid */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {allCategory.data?.map((item: ICategory) => (
              <button
                key={item._id}
                onClick={() => setCategory(item._id)}
                className={`
                px-4 py-6 h-40 flex flex-col items-center justify-center rounded-xl transition-all duration-200 gap-2
                ${
                  category === item._id
                    ? "bg-primary/50 text-white"
                    : "bg-gray-100 text-gray-700"
                }
              `}
              >
                <Image
                  src={item.categoryIcon}
                  alt="category.png"
                  width={1000}
                  height={1000}
                  className="h-10 w-10 rounded-lg"
                />
                <span className="text-sm font-medium">{item.categoryName}</span>
              </button>
            ))}
          </div>

          {/* Next Button */}
          <div className="text-center">
            <button
              className="bg-primary text-white py-2 px-10 rounded-md font-medium"
              onClick={() => setStep(3)}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white rounded-2xl p-8 w-full max-w-md relative lg:max-w-5xl ">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>

          {/* Title */}
          <h2 className="text-lg font-medium text-center mb-8 text-gray-900">
            Which category are you interested in?
          </h2>

          {/* Category Grid */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {dosageData.map((item) => (
              <button
                key={item.title}
                onClick={() => setDosage(item.title)}
                className={`
                px-4 py-6 h-40 flex flex-col items-center justify-center rounded-xl transition-all duration-200 gap-2
                ${
                  dosage === item.title
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700"
                }
              `}
              >
                <Image
                  src={item.image}
                  alt="category.png"
                  width={1000}
                  height={1000}
                  className="h-10 w-10 rounded-lg"
                />
                <span className="text-sm font-medium">{item.title}</span>
              </button>
            ))}
          </div>

          {/* Next Button */}
          <div className="text-center">
            <Link href={'/products'}>
              <button className="bg-primary text-white py-2 px-10 rounded-md font-medium">
                Next
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
