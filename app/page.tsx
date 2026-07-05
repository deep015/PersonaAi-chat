import PersonaCard from "@/components/PersonaCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      <section className="mx-auto max-w-6xl px-6 py-20">

        <div className="text-center">

          <h1 className="text-5xl font-bold">
            AI Mentor Chat
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Chat with AI personas inspired by your favourite mentors.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">

          <PersonaCard
            id="hitesh"
            name="Hitesh Choudhary"
            emoji="👨‍🏫"
            description="Friendly mentor for JavaScript, React, Node.js and career guidance."
          />

          <PersonaCard
            id="piyush"
            name="Piyush Garg"
            emoji="👨‍💻"
            description="Backend, DevOps, scalable architecture and production engineering."
          />

        </div>

      </section>

    </main>
  );
}