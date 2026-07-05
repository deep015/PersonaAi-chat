"use client";

import { useRouter } from "next/navigation";

type PersonaCardProps = {
  name: string;
  id: string;
  description: string;
  emoji: string;
};

export default function PersonaCard({
  name,
  id,
  description,
  emoji,
}: PersonaCardProps) {
  const router = useRouter();

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-md transition hover:shadow-xl">
      <div className="text-5xl">{emoji}</div>

      <h2 className="mt-4 text-2xl font-bold">{name}</h2>

      <p className="mt-2 text-gray-600">{description}</p>

      <button
        onClick={() => router.push(`/chat?persona=${id}`)}
        className="mt-6 w-full rounded-lg bg-black px-4 py-3 text-white hover:bg-gray-800"
      >
        Chat Now
      </button>
    </div>
  );
}