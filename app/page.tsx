"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import ExtensionCard from "../components/ExtensionCard";

export default function Home() {
  const [selected, setSelected] = useState("All");

  return (
    <main className="min-h-screen bg-[#EBF2FC] px-9 py-5">
      <Navbar />
      <Header selected={selected} setSelected={setSelected} />
      <ExtensionCard selected={selected} />
    </main>
  );
}