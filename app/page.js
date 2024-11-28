"use client";

import Image from "next/image";
import { useState, useEffect, useMemo, useCallback } from "react";

function debounce(func, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => func(...args), delay);
  };
}

export default function Home() {
  const [length, setLength] = useState(25);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState("PTx1f5DaFX");
  const [strength, setStrength] = useState("Weak");
  const [copyStatus, setCopyStatus] = useState(false);
  const [loading, setLoading] = useState(false); // Loading state
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("passwordHistory")) || [];
    setHistory(savedHistory);
  }, []);

  useEffect(() => {
    localStorage.setItem("passwordHistory", JSON.stringify(history));
  }, [history]);

  const debouncedSetLength = useCallback(
    debounce((value) => setLength(value), 300),
    [],
  );

  const debouncedSetOptions = useCallback(
    debounce((newOptions) => setOptions(newOptions), 300),
    [],
  );

  const handleLengthChange = (e) => {
    const value = Number(e.target.value);
    debouncedSetLength(value);
  };

  const handleOptionChange = (e) => {
    const { id, checked } = e.target;
    debouncedSetOptions((prevOptions) => ({
      ...prevOptions,
      [id]: checked,
    }));
  };

  const availableChars = useMemo(() => {
    const charSets = {
      uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      lowercase: "abcdefghijklmnopqrstuvwxyz",
      numbers: "0123456789",
      symbols: "!@#$%^&*()_+[]{}|;:,.<>?",
    };

    return Object.keys(options)
      .filter((key) => options[key])
      .map((key) => charSets[key])
      .join("");
  }, [options]);

  const generatePassword = () => {
    if (availableChars.length === 0) {
      setPassword("Please select at least one option!");
      setStrength("Weak");
      return;
    }

    setLoading(true); // Start loading
    setTimeout(() => {
      let generatedPassword = "";
      for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length);
        generatedPassword += availableChars[randomIndex];
      }

      setPassword(generatedPassword);
      calculateStrength(generatedPassword); // Dynamically update strength
      updateHistory(generatedPassword); // Update history
      setLoading(false); // Stop loading
    }, 1000); // Simulate a short delay for UX
  };

  const updateHistory = (newPassword) => {
    setHistory((prevHistory) => {
      const updatedHistory = [newPassword, ...prevHistory].slice(0, 3);
      return updatedHistory;
    });
  };

  const calculateStrength = (password) => {
    let score = 0;

    // Check for length
    if (password.length >= 8) score++; // Minimum acceptable length
    if (password.length >= 12) score++; // Better length
    if (password.length >= 16) score++; // Optimal length

    // Check for character variety
    if (/[A-Z]/.test(password)) score++; // Uppercase letters
    if (/[a-z]/.test(password)) score++; // Lowercase letters
    if (/[0-9]/.test(password)) score++; // Numbers
    if (/[!@#$%^&*()_+[\]{}|;:,.<>?]/.test(password)) score++; // Symbols

    // Determine strength based on score
    if (score <= 2) setStrength("Too Weak!");
    else if (score <= 4) setStrength("Weak");
    else if (score <= 6) setStrength("Medium");
    else setStrength("Strong");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password).then(() => {
      setCopyStatus(true);
      setTimeout(() => setCopyStatus(false), 2000);
    });
  };

  return (
    <div className="bg-black p-4 font-[family-name:var(--font-Jet)] font-extralight text-white">
      <div className="flex min-h-screen flex-col gap-5 md:mx-auto md:w-9/12 lg:w-5/12">
        <h1 className="text-center text-2xl font-semibold">
          Password Generator
        </h1>

        <div className="flex items-center justify-between rounded-md bg-darkBackground p-4 shadow-md">
          <p className="font-mono text-lg">{password}</p>
          <button
            onClick={copyToClipboard}
            aria-label={`Copy password to clipboard${copyStatus ? " - Copied!" : ""}`}
          >
            <Image
              src={copyStatus ? "/icon-check-green.svg" : "/icon-copy.svg"}
              width={20}
              height={20}
              alt={copyStatus ? "Copied!" : "Copy password"}
            />
          </button>
        </div>

        <div className="flex flex-col gap-2 rounded-md bg-darkBackground p-4 shadow-md">
          <h2 className="text-lg font-semibold">Recent Passwords</h2>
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

        <div className="flex flex-col gap-4 rounded-md bg-darkBackground p-6 shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Character Length</p>
            <p className="text-lg font-bold text-brightGreen">{length}</p>
          </div>

          <div className="relative w-full">
            <input
              type="range"
              min="1"
              max="50"
              defaultValue={length}
              onInput={handleLengthChange}
              className="slider-range"
              aria-label={`Password length: ${length}`}
              style={{
                background: `linear-gradient(to right, #A4FFAF ${
                  (length - 1) * 2
                }%, #e0e0e0 ${(length - 1) * 2}%)`,
              }}
            />
          </div>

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
                  defaultChecked={options[id]}
                  onChange={handleOptionChange}
                  className="custom-checkbox"
                  aria-label={label}
                />
                {label}
              </label>
            ))}
          </div>

          <div className="flex justify-between rounded-md bg-deepMuted p-4 shadow-md">
            <p className="font-medium uppercase text-subduedText">Strength</p>
            <div className="flex items-center gap-4">
              <p
                className={`font-semibold uppercase ${
                  strength === "Too Weak!"
                    ? "text-brightRed"
                    : strength === "Weak"
                      ? "text-coralOrange"
                      : strength === "Medium"
                        ? "text-sunnyYellow"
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
                      (strength === "Too Weak!"
                        ? 1
                        : strength === "Weak"
                          ? 2
                          : strength === "Medium"
                            ? 3
                            : 4)
                        ? strength === "Too Weak!"
                          ? "bg-brightRed"
                          : strength === "Weak"
                            ? "bg-coralOrange"
                            : strength === "Medium"
                              ? "bg-sunnyYellow"
                              : "bg-green-500"
                        : "border-2 bg-transparent"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={generatePassword}
            className="flex items-center justify-center gap-2 rounded-md bg-brightGreen p-4 font-bold uppercase text-black transition hover:bg-green-600"
            aria-label="Generate a new password"
          >
            {loading ? (
              <div className="spinner h-6 w-6 animate-spin rounded-full border-4 border-gray-300 border-t-brightGreen"></div>
            ) : (
              <>
                Generate
                <img
                  src="/icon-arrow-right.svg"
                  alt="Arrow"
                  className="h-4 w-4"
                />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
