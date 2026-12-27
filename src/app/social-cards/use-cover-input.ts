"use client";

import { useEffect, useState } from "react";

// Only take file drops and image clipboard events. Leave normal text pastes alone.
export function useCoverInput(upload: (file: File) => void) {
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    function paste(event: ClipboardEvent) {
      const file = Array.from(event.clipboardData?.files ?? []).find((item) =>
        item.type.startsWith("image/"),
      );
      if (!file || event.defaultPrevented) return;
      event.preventDefault();
      upload(file);
    }
    function drag(event: DragEvent) {
      if (!event.dataTransfer?.types.includes("Files")) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "copy";
      setDragging(true);
    }
    function leave(event: DragEvent) {
      if (!event.relatedTarget) setDragging(false);
    }
    function drop(event: DragEvent) {
      setDragging(false);
      if (!event.dataTransfer?.files.length) return;
      event.preventDefault();
      upload(event.dataTransfer.files[0]);
    }
    document.addEventListener("paste", paste);
    document.addEventListener("dragover", drag);
    document.addEventListener("dragleave", leave);
    document.addEventListener("drop", drop);
    return () => {
      document.removeEventListener("paste", paste);
      document.removeEventListener("dragover", drag);
      document.removeEventListener("dragleave", leave);
      document.removeEventListener("drop", drop);
    };
  }, [upload]);
  return dragging;
}
