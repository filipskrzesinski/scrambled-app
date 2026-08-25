"use client";
import { Swinger } from "@/ui/components/Swinger";

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center gap-16 bg-white">
      <Swinger size={28} />
      <Swinger size={40} />
      <Swinger size={64} defaultAngle={-35} />
    </div>
  );
}
