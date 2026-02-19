"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import Link from "next/link";
import { CategoryModal } from "../shared/modals/quize/CategoryModal";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-[650px] pb-24 text-white flex flex-col justify-center items-center lg:bg-gradient-to-r bg-gradient-to-b from-[#23173F] via-black to-black">
      <div className="container flex lg:flex-row flex-col gap-5 justify-between items-center relative z-0">
        <div>
          <h1 className="lg:text-[85px] text-[50px] lg:max-w-3xl font-bold font-cinzel lg:leading-[120px] text-center lg:text-start">
            Your High, Your Way...
          </h1>
          <div className="text-center lg:text-start">
            <button onClick={() => setIsModalOpen(true)} className="mt-4 mb-8 hover:underline">
              Not sure where to start? Take a quiz!
            </button>
          </div>

          <div className="space-x-5 text-center lg:text-start">
            <Link href={"/products"}>
              <Button className="text-center">Shop Now</Button>
            </Link>
            <Link href={"/blog"}>
              <Button
                variant="outline"
                className="bg-transparent border border-white/50"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        <div className="z-10 ">
          <Image
            src={"/hero.png"}
            alt="hero.png"
            width={1000}
            height={1000}
            className="mix-blend-darken"
          />
        </div>
      </div>

      <CategoryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
    </div>
  );
};

export default Hero;
