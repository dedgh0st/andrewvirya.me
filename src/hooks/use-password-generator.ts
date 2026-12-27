"use client";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  estimateStrength,
  generateSecret,
  getCharacterPool,
  getEntropy,
  type Mode,
} from "@/lib/password/generator";
export function usePasswordGenerator() {
  const [mode, setMode] = useState<Mode>("password");
  const [length, setLength] = useState(20);
  const [includeLetters, setIncludeLetters] = useState(true);
  const [includeDigits, setIncludeDigits] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [includeSimilar, setIncludeSimilar] = useState(false);
  const [secret, setSecret] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (inputRef.current) inputRef.current.value = "";
    };
  }, []);

  const characterPool = getCharacterPool({
    includeLetters,
    includeDigits,
    includeSymbols,
    includeSimilar,
  });
  const entropy = getEntropy(mode, length, characterPool);
  const strength = estimateStrength(entropy);
  const characterOptions = [
    {
      id: "pass-gen-letters",
      label: "Letters",
      example: "Aa",
      checked: includeLetters,
      setChecked: setIncludeLetters,
    },
    {
      id: "pass-gen-digits",
      label: "Digits",
      example: "12345",
      checked: includeDigits,
      setChecked: setIncludeDigits,
    },
    {
      id: "pass-gen-symbols",
      label: "Symbols",
      example: "@#$!&",
      checked: includeSymbols,
      setChecked: setIncludeSymbols,
    },
    {
      id: "pass-gen-similar",
      label: "Similar characters",
      example: "1l| O0 Z2",
      checked: includeSimilar,
      setChecked: setIncludeSimilar,
    },
  ];

  const clearSecret = () => {
    setSecret("");
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const generate = () => {
    setError("");
    try {
      const generated = generateSecret(mode, length, characterPool);
      setSecret(generated);
    } catch (generationError) {
      setSecret("");
      setError(
        generationError instanceof Error
          ? generationError.message
          : "Unable to generate a secret in this browser.",
      );
    }
  };

  const copySecret = async () => {
    if (!secret) return;
    try {
      await navigator.clipboard.writeText(secret);
      toast.success("Copied to clipboard.", { duration: 2500 });
    } catch {
      setError("Clipboard access failed. Copy the generated value manually.");
    }
  };

  return {
    mode,
    setMode,
    length,
    setLength,
    secret,
    error,
    inputRef,
    strength,
    entropy,
    characterOptions,
    clearSecret,
    generate,
    copySecret,
  };
}
