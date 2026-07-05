"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

type Props = {
  id: string;
  image: string;
  name: string;
  role: string;
  description: string;
  tags: string[];
  accent: "blue" | "purple";
};

export default function PersonaCard({
  id,
  image,
  name,
  role,
  description,
  tags,
  accent,
}: Props) {
  const router = useRouter();

  const button =
    accent === "blue"
      ? "bg-blue-600 hover:bg-blue-500"
      : "bg-violet-600 hover:bg-violet-500";

  const glow =
    accent === "blue"
      ? "hover:border-blue-500"
      : "hover:border-violet-500";

  return (
    <div
      className={`group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${glow}`}
    >
      {/* Cover */}

      <div className="relative h-40 bg-gradient-to-r from-slate-800 to-slate-900">

        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />

      </div>

      {/* Avatar */}

      <div className="relative flex justify-center">

        <Image
          src={image}
          alt={name}
          width={130}
          height={130}
          className="-mt-16 rounded-full border-4 border-slate-900 object-cover shadow-2xl"
        />

      </div>

      {/* Content */}

      <div className="p-8 text-center">

        <h2 className="text-2xl font-bold text-white">
          {name}
        </h2>

        <p className="mt-2 text-sm text-indigo-400">
          {role}
        </p>

        <p className="mt-5 leading-7 text-slate-400">
          {description}
        </p>

        {/* Skills */}

        <div className="mt-6 flex flex-wrap justify-center gap-2">

          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}

        </div>

        {/* Stats */}

        <div className="mt-8 grid grid-cols-3 gap-3">

          <div>
            <h3 className="text-xl font-bold text-white">
              100+
            </h3>

            <p className="text-xs text-slate-500">
              Tutorials
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">
              AI
            </h3>

            <p className="text-xs text-slate-500">
              Mentor
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">
              24×7
            </h3>

            <p className="text-xs text-slate-500">
              Available
            </p>
          </div>

        </div>

        {/* Button */}

        <button
          onClick={() => router.push(`/chat?persona=${id}`)}
          className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white transition ${button}`}
        >
          Start Chatting

          <ArrowRight size={18} />

        </button>

      </div>

    </div>
  );
}