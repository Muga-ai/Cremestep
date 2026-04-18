"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
export default function Home() {
  const images = [
    "/images/hero1.png",
    "/images/hero2.png",
    "/images/hero3.png",
    "/images/hero4.png",
    "/images/hero5.png",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-col">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-4 sm:px-6 py-4 shadow-sm sticky top-0 bg-white z-50">
        <h1 className="text-lg sm:text-xl font-bold">R&P Cremestep</h1>

        <div className="space-x-6 hidden md:flex">
          <Link href="#shop">Shop</Link>
          <Link href="#">Men</Link>
          <Link href="#">Women</Link>
        </div>

        <a
          href="https://wa.me/254721339435"
          className="bg-black text-white px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm"
        >
          WhatsApp
        </a>
      </nav>

      {/* HERO SLIDER */}
      <section className="relative h-[75vh] flex items-center justify-center text-center text-white">

        {/* Background Image */}
       {images.map((img, i) => (
  <Image
    key={i}
    src={img}
    alt="Shoes"
    fill
    priority={i === 0}
    sizes="100vw"
    className={`object-cover transition-opacity duration-1000 absolute inset-0 ${
      i === index ? "opacity-100 z-0" : "opacity-0 z-0"
    }`}
  />
))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 px-4">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">
            Step Into Confidence
          </h2>

          <p className="mt-4 text-sm sm:text-base md:text-lg max-w-md mx-auto text-gray-200">
            Premium sneakers & official shoes in Nairobi. Fast delivery. Pay on delivery.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#shop"
              className="bg-white text-black px-6 py-3 rounded-xl font-medium"
            >
              Shop Now
            </a>

            <a
              href="https://wa.me/254721339435"
              className="border border-white px-6 py-3 rounded-xl"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>
<div className="bg-red-500 text-white p-10 text-center text-3xl font-bold">
  ✅ Tailwind is working if you see this red box!
</div>
      {/* FEATURES */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-4 sm:px-6 py-12 sm:py-16 text-center">
        <div>
          <h3 className="font-semibold text-lg">🚚 Fast Delivery</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Same-day Nairobi delivery available.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-lg">💯 Authentic Quality</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Only premium, long-lasting footwear.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-lg">💳 Easy Payments</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Pay via M-Pesa or on delivery.
          </p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="shop" className="px-4 sm:px-6 py-12 sm:py-16 bg-gray-50">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          Trending Collection
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4"
            >
              <div className="h-48 sm:h-56 bg-gray-200 rounded-xl mb-4"></div>

              <h3 className="font-semibold text-sm sm:text-base">
                Premium Sneakers
              </h3>

              <p className="text-gray-500 text-sm">KES 800</p>

              <a
                href="https://wa.me/254721339435"
                className="block mt-4 bg-black text-white text-center py-2 rounded-xl text-sm"
              >
                Order Now
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">
          Why Nairobi Chooses Us
        </h2>
        <p className="max-w-2xl mx-auto text-gray-600 text-sm sm:text-base">
          At R&P Cremestep Collection, we combine style, durability, and affordability.
          Whether you need sneakers for everyday hustle or official shoes for business,
          we’ve got you covered.
        </p>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 bg-black text-white text-center">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Ready to Upgrade Your Style?
        </h2>

        <p className="mt-4 text-gray-300 text-sm sm:text-base">
          Browse our latest collection or order instantly via WhatsApp.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <a
            href="#shop"
            className="bg-white text-black px-6 py-3 rounded-xl"
          >
            Shop Now
          </a>

          <a
            href="https://wa.me/254721339435"
            className="border border-white px-6 py-3 rounded-xl"
          >
            Order via WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-4 sm:px-6 py-10 bg-gray-100">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div>
            <h3 className="font-bold">R&P Cremestep</h3>
            <p className="text-gray-600 mt-2">
              Premium footwear store based in Nairobi.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="mt-2 space-y-1 text-gray-600">
              <li><Link href="#shop">Shop</Link></li>
              <li><Link href="#">Men</Link></li>
              <li><Link href="#">Women</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Contact</h3>
            <p className="text-gray-600 mt-2">
              Nairobi, Kenya <br />
              +254 721339435
            </p>
          </div>
        </div>

        <p className="text-center text-gray-500 mt-8 text-xs">
          © {new Date().getFullYear()} R&P Cremestep Collection.
        </p>
      </footer>
    </main>
  );
}