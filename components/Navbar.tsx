"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="max-w-md lg:max-w-6xl mx-auto px-4 py-3 bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-between">
        <Image
          src="/images/logo.svg"
          width={60}
          height={60}
          alt="logo"
          className="w-28 lg:w-36 h-auto"
        />
      </div>
    </nav>
  );
}