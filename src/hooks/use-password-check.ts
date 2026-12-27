"use client";
import { useEffect, useRef, useState } from "react";
import {
  type CheckResult,
  checkExposure,
  guidelines,
} from "@/lib/password/check";
export function usePasswordCheck() {
  const [password, setPassword] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const requestRef = useRef<AbortController | null>(null);

  useEffect(
    () => () => {
      if (inputRef.current) inputRef.current.value = "";
      requestRef.current?.abort();
    },
    [],
  );

  const checksPassed = guidelines.every(({ test }) => test(password));
  const borderColor = !password
    ? "border-input"
    : checksPassed
      ? "border-emerald-500"
      : "border-red-500";

  function changePassword(value: string) {
    requestRef.current?.abort();
    requestRef.current = null;
    setIsChecking(false);
    setPassword(value);
    setResult(null);
  }

  const checkPassword = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password || isChecking) return;

    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setIsChecking(true);
    setResult(null);

    try {
      const outcome = await checkExposure(password, controller.signal);
      if (!controller.signal.aborted) setResult(outcome);
    } catch (error) {
      if (!controller.signal.aborted) {
        setResult({
          kind: "error",
          message:
            error instanceof Error
              ? `Unable to complete the breach check. ${error.message}`
              : "Unable to complete the breach check. Please try again.",
        });
      }
    } finally {
      if (!controller.signal.aborted) setIsChecking(false);
    }
  };

  return {
    password,
    changePassword,
    checkPassword,
    isChecking,
    result,
    borderColor,
    inputRef,
  };
}
