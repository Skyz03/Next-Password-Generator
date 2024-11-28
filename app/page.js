"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [length, setLength] = useState(25); // State for password length
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  }); // State for checkbox options
  const [password, setPassword] = useState("PTx1f5DaFX"); // State for generated password
  const [strength, setStrength] = useState("Weak"); // State for password strength
  const [copyStatus, setCopyStatus] = useState(false); // State for copy status
  const [history, setHistory] = useState([]); // State for password history

  // On Component Mount, Retrieve History from LocalStorage
  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("passwordHistory")) || [];
    setHistory(savedHistory);
  }, []);

  // Save History to LocalStorage Whenever It Changes
  useEffect(() => {
    localStorage.setItem("passwordHistory", JSON.stringify(history));
  }, [history]);

  // Handle slider input
  const handleLengthChange = (e) => {
    setLength(Number(e.target.value));
  };

  // Handle checkbox toggle
  const handleOptionChange = (e) => {
    const { id, checked } = e.target;
    setOptions((prevOptions) => ({
      ...prevOptions,
      [id]: checked,
    }));
  };

  // Generate random password
  const generatePassword = () => {
    const charSets = {
      uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      lowercase: "abcdefghijklmnopqrstuvwxyz",
      numbers: "0123456789",
      symbols: "!@#$%^&*()_+[]{}|;:,.<>?",
    };

    let availableChars = "";
    if (options.uppercase) availableChars += charSets.uppercase;
    if (options.lowercase) availableChars += charSets.lowercase;
    if (options.numbers) availableChars += charSets.numbers;
    if (options.symbols) availableChars += charSets.symbols;

    if (availableChars.length === 0) {
      setPassword("Please select at least one option!");
      setStrength("Weak");
      return;
    }

    let generatedPassword = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * availableChars.length);
      generatedPassword += availableChars[randomIndex];
    }

    setPassword(generatedPassword);
    calculateStrength(generatedPassword); // Dynamically update strength
    updateHistory(generatedPassword); // Update history
  };

  // Update History with the New Password
  const updateHistory = (newPassword) => {
    setHistory((prevHistory) => {
      const updatedHistory = [newPassword, ...prevHistory].slice(0, 3); // Keep only the last 3 passwords
      return updatedHistory;
    });
  };

  // Calculate password strength
  const calculateStrength = (password) => {
    let score = 0;

    // Criteria: Increase score based on length
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;

    // Criteria: Increase score based on character variety
    if (/[A-Z]/.test(password)) score++; // Contains uppercase
    if (/[a-z]/.test(password)) score++; // Contains lowercase
    if (/[0-9]/.test(password)) score++; // Contains numbers
    if (/[!@#$%^&*()_+[\]{}|;:,.<>?]/.test(password)) score++; // Contains symbols

    // Determine strength level based on score
    if (score <= 2) setStrength("Weak");
    else if (score <= 4) setStrength("Medium");
    else setStrength("Strong");
  };

  // Copy password to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(password).then(() => {
      setCopyStatus(true); // Indicate success
      setTimeout(() => setCopyStatus(false), 2000); // Reset status after 2 seconds
    });
  };

  return (
    <div className="flex min-h-screen flex-col gap-5 bg-black p-4 font-[family-name:var(--font-Jet)] font-extralight text-white">
      {/* Page Title */}
      <h1 className="text-center text-2xl font-semibold">Password Generator</h1>

      {/* Generated Password Card */}
      <div className="flex items-center justify-between rounded-md bg-darkBackground p-4 shadow-md">
        <p className="font-mono text-lg">{password}</p>
        <button onClick={copyToClipboard} aria-label="Copy to clipboard">
          <Image
            src={copyStatus ? "/icon-check-green.svg" : "/icon-copy.svg"}
            width={20}
            height={20}
            alt={copyStatus ? "Copied!" : "Copy password"}
          />
        </button>
      </div>

      {/* Recent History Section */}
      <div className="flex flex-col gap-2 rounded-md bg-darkBackground p-4 shadow-md">
        <h2 className="text-lg font-semibold">Recent Passwords (3 max)</h2>
        {history.length === 0 ? (
          <p className="text-sm text-gray-400">No passwords generated yet.</p>
        ) : (
          <ul className="list-disc pl-4 text-sm text-gray-300">
            {history.map((item, index) => (
              <li key={index} className="font-mono">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Settings Section */}
      <div className="flex flex-col gap-4 rounded-md bg-darkBackground p-6 shadow-md">
        {/* Character Length Slider */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Character Length</p>
          <p className="text-lg font-bold text-brightGreen">{length}</p>
        </div>

        <div className="relative w-full">
          <input
            type="range"
            min="1"
            max="50"
            value={length}
            onInput={handleLengthChange}
            className="slider-range"
            style={{
              background: `linear-gradient(to right, #A4FFAF ${
                (length - 1) * 2
              }%, #e0e0e0 ${(length - 1) * 2}%)`,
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
              <input
                type="checkbox"
                id={id}
                checked={options[id]}
                onChange={handleOptionChange}
                className="custom-checkbox"
              />
              {label}
            </label>
          ))}
        </div>

        {/* Strength Indicator */}
        <div className="flex justify-between rounded-md bg-deepMuted p-4 shadow-md">
          <p className="font-medium uppercase text-subduedText">Strength</p>
          <div className="flex items-center gap-4">
            <p
              className={`font-semibold uppercase ${
                strength === "Weak"
                  ? "text-red-500"
                  : strength === "Medium"
                    ? "text-yellow-500"
                    : "text-green-500"
              }`}
            >
              {strength}
            </p>
            <div className="flex gap-2">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className={`h-7 w-2 ${
                    index <
                    (strength === "Weak" ? 1 : strength === "Medium" ? 3 : 4)
                      ? strength === "Weak"
                        ? "bg-red-500"
                        : strength === "Medium"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                      : "border-2 bg-transparent"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={generatePassword}
          className="flex items-center justify-center gap-2 rounded-md bg-brightGreen p-4 font-bold uppercase text-black transition hover:bg-green-600"
        >
          Generate
          <img src="/icon-arrow-right.svg" alt="Arrow" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
