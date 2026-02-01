"use client";
import { useState } from "react";
import { shoeVariants } from "./shoeVariants";
import {ShoeShowcase} from "./ShoeShowcase";

export function Hero() {
  const [active, setActive] = useState<keyof typeof shoeVariants>("red");
  console.log(active)

  return (
    <div className="relative h-screen overflow-hidden bg-linear-to-b pt-5 from-[#FFFFFF] from-60% to-black to-100% h-screen">
        <div className="absolute bottom-70 left-1/2 -translate-x-1/2 w-full"><ShoeShowcase variant={shoeVariants[active]} /></div>
      

      <div className="absolute bottom-25 left-1/2 -translate-x-1/2 flex gap-3">
        {Object.keys(shoeVariants).map((key) => (
          <button
            key={key}
            onClick={() => setActive(key as any)}
            className="w-4 h-4 rounded-full border"
            style={{ background: shoeVariants[key].textColor }}
          />
        ))}
      </div>
    </div>
  );
}
