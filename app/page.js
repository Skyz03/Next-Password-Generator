import Image from "next/image";

export default function Home() {
  return (
    // Main container with global styles for layout and theming
    <div className="flex min-h-screen flex-col gap-5 bg-black p-4 font-[family-name:var(--font-Jet)] font-extralight text-white">
      {/* Page Title */}
      <h1 className="text-center text-2xl font-semibold">Password Generator</h1>

      {/* Generated Password Card */}
      <div className="flex items-center justify-between rounded-md bg-darkBackground p-4 shadow-md">
        {/* Generated password display */}
        <p className="font-mono text-lg">PTx1f5DaFX</p>
        {/* Copy icon */}
        <Image
          src="/icon-copy.svg"
          width={20}
          height={20}
          alt="Copy password"
        />
      </div>

      {/* Settings Card */}
      <div className="flex flex-col gap-4 rounded-md bg-darkBackground p-6 shadow-md">
        {/* Character Length Section */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Character Length</p>
          <p className="text-lg font-bold text-brightGreen">10</p>
        </div>

        {/* Character Length Slider */}
        <input
          type="range"
          min="1"
          max="50"
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-brightGreen"
        />

        {/* Checkbox Options for Character Inclusion */}
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input type="checkbox" id="uppercase" value="Uppercase" />
            Include Uppercase Letters
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" id="lowercase" value="Lowercase" />
            Include Lowercase Letters
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" id="numbers" value="Numbers" />
            Include Numbers
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" id="symbols" value="Symbols" />
            Include Symbols
          </label>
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
