"use client";

import { CopyIcon, SparklesIcon, XIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePasswordGenerator } from "@/hooks/use-password-generator";

export default function PassGenTab() {
  const {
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
  } = usePasswordGenerator();
  return (
    <div className="space-y-5">
      <ToggleGroup
        type="single"
        value={mode}
        aria-label="Generator mode"
        variant="outline"
        spacing={0}
        onValueChange={(value) => {
          if (value === "password" || value === "passphrase") {
            setMode(value);
            clearSecret();
          }
        }}
        className="grid w-full grid-cols-2 border border-border p-1"
      >
        <ToggleGroupItem
          value="password"
          className="h-auto px-3 py-2 text-sm font-medium data-[state=on]:bg-foreground data-[state=on]:text-background"
        >
          Password
        </ToggleGroupItem>
        <ToggleGroupItem
          value="passphrase"
          className="h-auto px-3 py-2 text-sm font-medium data-[state=on]:bg-foreground data-[state=on]:text-background"
        >
          Passphrase
        </ToggleGroupItem>
      </ToggleGroup>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-foreground">
          <Label htmlFor="pass-gen-length">
            Length {mode === "passphrase" ? "(words)" : "(characters)"}
          </Label>
          <output
            htmlFor="pass-gen-length"
            className="font-mono text-foreground"
          >
            {length}
          </output>
        </div>
        <Slider
          id="pass-gen-length"
          aria-label="Generated length"
          min={4}
          max={40}
          value={[length]}
          onValueChange={(values) => {
            const nextLength = values[0];
            if (nextLength !== undefined) {
              setLength(nextLength);
              clearSecret();
            }
          }}
          className="[&_[data-slot=slider-range]]:bg-primary [&_[data-slot=slider-thumb]]:border-primary [&_[data-slot=slider-thumb]]:bg-background [&_[data-slot=slider-track]]:bg-muted"
        />
        <div className="flex justify-between text-[13px] text-muted-foreground">
          <span>4</span>
          <span>40</span>
        </div>
      </div>

      {mode === "password" && (
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-medium text-muted-foreground">
            Character options
          </legend>
          {characterOptions.map(
            ({ id, label, example, checked, setChecked }) => (
              <div key={id} className="flex items-center gap-2">
                <Checkbox
                  id={id}
                  checked={checked}
                  onCheckedChange={(nextChecked) => {
                    setChecked(nextChecked === true);
                    clearSecret();
                  }}
                />
                <Label
                  htmlFor={id}
                  className="flex-wrap text-sm text-foreground"
                >
                  {label}
                  <span className="text-muted-foreground">
                    (e.g. {example})
                  </span>
                </Label>
              </div>
            ),
          )}
        </fieldset>
      )}

      <div className="space-y-2" aria-live="polite">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Estimated strength</span>
          <Badge
            className={`border-border bg-transparent ${
              strength.label === "Weak"
                ? "text-red-700 dark:text-red-400"
                : strength.label === "Fair"
                  ? "text-amber-700 dark:text-amber-300"
                  : "text-emerald-700 dark:text-emerald-400"
            }`}
          >
            {strength.label} · {Math.floor(entropy)} bits
          </Badge>
        </div>
        <Progress
          aria-label={`Estimated strength: ${strength.label}`}
          value={Math.min((entropy / 80) * 100, 100)}
          className={`bg-muted ${
            strength.label === "Weak"
              ? "**:data-[slot=progress-indicator]:bg-red-500"
              : strength.label === "Fair"
                ? "**:data-[slot=progress-indicator]:bg-amber-400"
                : "**:data-[slot=progress-indicator]:bg-emerald-400"
          }`}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="pass-gen-output" className="sr-only">
          Generated secret
        </Label>
        <div className="relative">
          <Input
            ref={inputRef}
            id="pass-gen-output"
            type="text"
            readOnly
            value={secret}
            placeholder="Generated secret"
            className="h-9 w-full border-input bg-background py-2 pr-20 pl-3 font-mono text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-emerald-500"
          />
          <div className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Clear generated secret"
                  onClick={clearSecret}
                  className="h-7 w-7 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <XIcon aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Clear</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  disabled={!secret}
                  variant="ghost"
                  size="icon"
                  onClick={copySecret}
                  aria-label="Copy generated secret"
                  className="h-7 w-7 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <CopyIcon aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Copy</TooltipContent>
            </Tooltip>
          </div>
        </div>
        <Button type="button" onClick={generate} className="w-full">
          <SparklesIcon aria-hidden="true" />
          Generate {mode}
        </Button>
      </div>

      <div className="text-sm empty:hidden" aria-live="polite">
        {error && <p className="text-red-700 dark:text-red-400">{error}</p>}
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Secrets are generated locally with the browser cryptographic random
        number generator. They are not sent to analytics or any server.
      </p>
    </div>
  );
}
