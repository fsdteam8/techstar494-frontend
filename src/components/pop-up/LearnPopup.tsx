"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { X } from "lucide-react"

interface LearnPopupProps {
  isOpen?: boolean
  onMouseEnter?: () => void
  onMouseLeave?: () => void
  onClose?: () => void
}

export function LearnPopup({ isOpen = true, onMouseEnter, onMouseLeave, onClose }: LearnPopupProps) {
  if (!isOpen) return null

  const articles = [
    "Is Grand Purp Legal? What You Need to Know About Hemp & THC Laws",
    "What Is THCa? Benefits, Effects, and How It Differs From THC",
    "What Are Cannabinoids? A Simple Guide to Hemp's Active Ingredients",
    "How Does Grand Purp Ensure High-Quality Hemp Products?",
    "Meet the Faces Behind Grand Purp: Our Team and Community Stories",
  ]

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 -top-64"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Card className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-4 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
        >
          <X className="w-4 h-4 text-gray-600 hover:text-gray-800" />
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Left side - Image */}
          <div className="md:w-1/2 relative">
            <Image
              src="/learn-popup.jpg"
              alt="Hemp plant in pot on wooden surface"
              width={400}
              height={300}
              className="w-full h-64 md:h-full object-cover"
            />
          </div>

          {/* Right side - Content */}
          <div className="md:w-1/2 bg-purple-50 p-8 flex flex-col justify-between">
            {/* Article list */}
            <div className="space-y-4 mb-8">
              {articles.map((article, index) => (
                <div key={index} className="border-b border-purple-200 pb-3">
                  <h3 className="text-gray-800 text-sm font-medium leading-relaxed hover:text-purple-700 cursor-pointer transition-colors">
                    {article}
                  </h3>
                </div>
              ))}
            </div>

            {/* Learn More button */}
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-2 rounded-lg font-medium self-start">
              Learn More
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
