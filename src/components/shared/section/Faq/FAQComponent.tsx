"use client"
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRightSquare } from "lucide-react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";

interface IFaq {
  _id: string;
  question: string;
  answer: string;
}

// Skeleton component for FAQ items with matching style
const FaqSkeleton = () => {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="bg-[#f2ebff] rounded-lg border border-[#d9c8ff] overflow-hidden"
        >
          <div className="px-6 py-4 bg-gradient-to-r from-[#f2ebff] to-[#e8d9ff]">
            <div className="h-6 bg-gradient-to-r from-[#e8d9ff] to-[#d9c8ff] rounded w-4/5 mb-2 animate-pulse"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default function FaqComponent() {
  const { data: allFaq = [], isLoading } = useQuery({
    queryKey: ["all-faq"],
    queryFn: async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/faq`);
      const data = await res.json();
      return data.data;
    },
  });

  return (
    <div className="container mt-28 relative">
      <div>
        <Image
          src={"/faq-leaf.png"}
          alt="faq-leaf.png"
          width={1000}
          height={1000}
          className="h-[300px] w-[300px] absolute z-40 -right-24 -top-32 blur-[2px] -rotate-[135deg]"
        />
      </div>

      <div>
        <Image
          src={"/faq-leaf.png"}
          alt="faq-leaf.png"
          width={1000}
          height={1000}
          className="h-[200px] w-[200px] absolute z-40 -left-10 -bottom-16 blur-sm rotate-[45deg]"
        />
      </div>

      <div
        style={{
          backgroundImage: "url('/faq-bg.png')",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundBlendMode: "overlay",
        }}
        className="relative overflow-hidden bg-[#f2ebff] p-6 lg:p-24 rounded-lg"
      >
        <div>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Header */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Frequently
                  <br />
                  Asked
                  <br />
                  Questions
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed max-w-md">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros elementum tristique. Duis
                  cursus, mi quis viverra ornare, eros dolor interdum nulla.
                </p>
              </div>
              <Button className=" text-white px-8 py-3 rounded-lg font-medium">
                Explore All <ArrowRightSquare />
              </Button>
            </div>

            {/* Right Column - FAQ Accordion or Skeleton */}
            <div className="space-y-4">
              {isLoading ? (
                <FaqSkeleton />
              ) : (
                <Accordion
                  type="single"
                  collapsible
                  defaultValue="item-1"
                  className="space-y-4"
                >
                  {allFaq.map((item: IFaq) => (
                    <AccordionItem
                      key={item._id}
                      value={item._id}
                      className="bg-[#411c96] rounded-lg border-none overflow-hidden"
                    >
                      <AccordionTrigger className="px-6 py-4 text-white hover:no-underline hover:bg-[#411c96] transition-colors [&[data-state=open]]:bg-[#411c96]">
                        <span className="text-left font-medium">
                          {item.question}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 p-4 text-purple-100 leading-relaxed bg-[#3b2377]">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}