// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

interface Props {
  message?: string;
}

export function LoadingScreen({ message = "Loading..." }: Props) {
  return (
    <div className="absolute inset-0 bg-surface flex flex-col items-center justify-center gap-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-flood-800" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-flood-500 animate-spin" />
      </div>
      <p className="text-sm text-slate-400">{message}</p>
    </div>
  );
}
