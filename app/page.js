"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  // State for slider value
  const [value, setValue] = useState(25);

  // Handle slider input
  const handleInput = (e) => {
    setValue(e.target.value);
  };

  return (
    <div className="flex min-h-screen flex-col gap-5 bg-black p-4 font-[family-name:var(--font-Jet)] font-extralight text-white">
      {/* Page Title */}
      <h1 className="text-center text-2xl font-semibold">Password Generator</h1>

      {/* Generated Password Card */}
      <div className="flex items-center justify-between rounded-md bg-darkBackground p-4 shadow-md">
        <p className="font-mono text-lg">PTx1f5DaFX</p>
        <Image
          src="/icon-copy.svg"
          width={20}
          height={20}
          alt="Copy password"
        />
      </div>

      {/* Settings Section */}
      <div className="flex flex-col gap-4 rounded-md bg-darkBackground p-6 shadow-md">
        {/* Character Length Slider */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Character Length</p>
          <p className="text-lg font-bold text-brightGreen">{value}</p>
        </div>

        <div className="relative w-full">
          <input
            type="range"
            min="1"
            max="50"
            value={value}
            onInput={handleInput}
            className="slider-range"
            style={{
              background: `linear-gradient(to right, #A4FFAF ${(value - 1) * 2}%, #e0e0e0 ${(value - 1) * 2}%)`,
            }}
          />
        </div>

        {/* Checkbox Options */}
        <div className="flex flex-col gap-2">
          {[
            { id: "uppercase", label: "Include Uppercase Letters" },
            { id: "lowercase", label: "Include Lowercase Letters" },
            { id: "numbers", label: "Include Numbers" },
            { id: "symbols", label: "Include Symbols" },
          ].map(({ id, label }) => (
            <label key={id} className="flex items-center gap-2">
              <input type="checkbox" id={id} className="custom-checkbox" />
              {label}
            </label>
          ))}
        </div>

        {/* Strength Indicator */}
        <div className="flex justify-between rounded-md bg-deepMuted p-4 shadow-md">
          <p className="font-medium uppercase text-subduedText">Strength</p>
          <div className="flex items-center gap-4">
            <p className="font-semibold uppercase text-brightGreen">Medium</p>
            <div className="flex gap-2">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className={`h-7 w-2 ${
                    index < 3 ? "bg-sunnyYellow" : "border-2 bg-transparent"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <button className="flex items-center justify-center gap-2 rounded-md bg-brightGreen p-4 font-bold uppercase text-black transition hover:bg-green-600">
          Generate
          <img src="/icon-arrow-right.svg" alt="Arrow" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
