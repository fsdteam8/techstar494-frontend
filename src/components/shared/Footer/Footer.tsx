"use client";

import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Linkedin, Twitter, Instagram } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export default function Footer() {
  const [email, setEmail] = useState("");

  // API call
  const subscribeMutation = useMutation({
    mutationKey: ["subscribe"],
    mutationFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/subscriber/create-subscribe`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to subscribe");
      }
      return res.json();
    },
    onSuccess: (data) => {
      toast.success(data?.message || "Subscribed successfully!");
      setEmail("");
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (err: any) => {
      toast.error(err.message || "Something went wrong");
    },
  });
  return (
    <footer className="bg-[#301f57] text-white py-12 px-6 mt-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4">Grand Purp</h3>
            <div>
              <h4 className="font-semibold mb-3">Subscribe to get 20% off</h4>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white placeholder:text-black text-black h-[40px]"
                />
                <Button
                  className="bg-purple-600 hover:bg-purple-700 h-[40px]"
                  onClick={() => {
                    if (!email) {
                      toast.error("Please enter an email");
                      return;
                    }
                    subscribeMutation.mutate();
                  }}
                  disabled={subscribeMutation.isPending}
                >
                  {subscribeMutation.isPending ? "Subscribing..." : "Subscribe"}
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop */}
          {/* <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  href=""
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Gummies
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Prerolls
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Edibles
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Vapes
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Flower
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Beverage
                </Link>
              </li>
            </ul>
          </div> */}

          {/* Learn */}
          <div>
            <h4 className="font-semibold mb-4">Learn</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="legality"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Legality
                </Link>
              </li>
              <li>
                <Link
                  href="refund-policy"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  href="COAs"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Grand Purp COAs
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <Link
                  href="privacy-policy"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="terms-and-condition"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="fadDisclaimer"
                  className="text-gray-100 hover:text-white transition-colors"
                >
                  FDA Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact us */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="text-sm text-gray-100 space-y-1">
              <p>Store Location Here</p>
              <p>Call us: +1234567890</p>
              <p>WhatsApp: +1234567890</p>
              <p>example@example.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-100 mb-4 md:mb-0">
            © 2025 - Grand Purp - All rights reserved
          </p>

          <div className="flex space-x-4">
            <Link
              href="#"
              className="text-gray-100 hover:text-white transition-colors"
            >
              <Facebook size={20} />
            </Link>
            <Link
              href="#"
              className="text-gray-100 hover:text-white transition-colors"
            >
              <Linkedin size={20} />
            </Link>
            <Link
              href="#"
              className="text-gray-100 hover:text-white transition-colors"
            >
              <Twitter size={20} />
            </Link>
            <Link
              href="#"
              className="text-gray-100 hover:text-white transition-colors"
            >
              <Instagram size={20} />
            </Link>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute right-8 bottom-8 opacity-20">
          <svg width="80" height="80" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 10 L60 30 L80 30 L65 45 L70 65 L50 55 L30 65 L35 45 L20 30 L40 30 Z" />
          </svg>
        </div>
      </div>
    </footer>
  );
}
