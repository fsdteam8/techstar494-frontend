"use client";
import { LearnPopup } from "@/components/pop-up/LearnPopup";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Logo from "@/components/ui/logo";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import useCartStore from "@/zustand/cart";
import { useProductFilterState } from "@/zustand/products/productFilter";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { useState, useRef, useCallback } from "react";

interface Props {
  isLoggedin: boolean;
}

const Navbar = ({ isLoggedin }: Props) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLearnPopupOpen, setIsLearnPopupOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { cartQuantity } = useCartStore();

  const navigationItems = [
    { name: "Products", href: "/products" },
    { name: "Contact", href: "/contact-us" },
  ];

  const handleMouseEnter = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsLearnPopupOpen(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      setIsLearnPopupOpen(false);
    }, 150);
  }, []);

  const handleClosePopup = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsLearnPopupOpen(false);
  }, []);

  const experiences = [
    { name: "Relaxing" },
    { name: "Energizing" },
    { name: "Creative" },
    { name: "Social" },
    { name: "Sleep" },
    { name: "Focus" },
    { name: "Happy" },
  ];

  const dosage = [
    { name: "Low Potency" },
    { name: "Medium Potency" },
    { name: "High Potency" },
  ];

  const { setExperience, setCategory, setDosage } = useProductFilterState();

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

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Learn Popup */}
      {isLearnPopupOpen && (
        <LearnPopup
          isOpen={isLearnPopupOpen}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClose={handleClosePopup}
        />
      )}

      <div className="container">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <NavigationMenu>
                <NavigationMenuItem className="list-none">
                  <NavigationMenuTrigger className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
                    Shop All
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="lg:w-[900px] p-6 px-10 flex items-start justify-between text-start">
                    <div>
                      <h1 className="font-bold text-xl hover:underline mb-4">
                        Shop By Experiences
                      </h1>

                      <div className="flex flex-col gap-5 items-start">
                        {experiences.map((item, index) => (
                          <Link
                            key={index}
                            href={"/products"}
                            onClick={() => setExperience(item.name)}
                          >
                            <button className="hover:underline font-semibold">
                              {item.name}
                            </button>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h1 className="font-bold text-xl hover:underline mb-4">
                        Shop By Categories
                      </h1>

                      <div className="flex flex-col gap-5 items-start">
                        {allCategory.data?.map(
                          (item: { _id: string; categoryName: string }) => (
                            <Link
                              key={item?._id}
                              href={"/products"}
                              onClick={() => setCategory(item.categoryName)}
                            >
                              <button className="hover:underline font-semibold">
                                {item.categoryName}
                              </button>
                            </Link>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <h1 className="font-bold text-2xl hover:underline mb-4">
                        Shop By Dosage
                      </h1>

                      <div className="flex flex-col gap-5 items-start">
                        {dosage.map((item, index) => (
                          <Link
                            key={index}
                            href={"/products"}
                            onClick={() => setDosage(item.name)}
                          >
                            <button className="hover:underline font-semibold">
                              {item.name}
                            </button>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenu>

              {navigationItems.slice(0, 2).map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
                >
                  {item.name}
                </Link>
              ))}

              {/* Learn Menu Item */}
              <div
                className="relative"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`text-gray-700 px-3 py-2 text-sm font-medium transition-colors ${
                    isLearnPopupOpen
                      ? "text-purple-600"
                      : "hover:text-purple-600"
                  }`}
                >
                  Learn
                </button>
              </div>

              {navigationItems.slice(3, 5).map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
                >
                  {item.name}
                </Link>
              ))}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-1 text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
                    <h1>About</h1>{" "}
                    <h1>
                      <ChevronDown className="h-3 w-3" />
                    </h1>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-40 py-2">
                  <div className="text-center">
                    <Link href={""}>
                      {" "}
                      <h1 className="hover:text-primary">Review</h1>
                    </Link>
                    <Link href={"/contact-us"}>
                      <h1 className="hover:text-primary my-3 ">Contact</h1>
                    </Link>
                    <Link href={""}>
                      <h1 className="hover:text-primary">FAQ</h1>
                    </Link>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-700 hover:text-purple-600 transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <Link href={"/add-to-cart"}>
              <button className="relative text-gray-700 hover:text-purple-600 transition-colors">
                <ShoppingCart className="h-5 w-5" />
                {cartQuantity > 0 && (
                  <Badge
                    variant="secondary"
                    className="absolute -top-2 -right-2 bg-purple-600 hover:bg-purple-600 text-white rounded-full h-5 w-5 flex items-center justify-center p-0"
                  >
                    {cartQuantity}
                  </Badge>
                )}
              </button>
            </Link>
            <div className="hidden md:block">
              {isLoggedin ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      size="icon"
                      className="text-gray-700 bg-transparent hover:bg-primary/30 hover:text-purple-600 transition-colors"
                    >
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <Link href={"/account/my-profile"}>
                      <DropdownMenuItem>Profile</DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={async () => {
                        await signOut();
                      }}
                      className="cursor-pointer"
                    >
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button asChild>
                  <Link href="/login">Login</Link>
                </Button>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-700 hover:text-purple-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-purple-600 block px-3 py-2 text-base font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {!isLoggedin ? (
                <Button
                  asChild
                  className="w-full"
                  onClick={() => setIsMobileMenuOpen((p) => !p)}
                >
                  <Link href="/login">Login</Link>
                </Button>
              ) : (
                <div className="space-y-3">
                  <Link href={"/my-profile"}>
                    <Button className="w-full cursor-pointer">Profile</Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={async () => {
                      await signOut();
                    }}
                  >
                    Logout
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
