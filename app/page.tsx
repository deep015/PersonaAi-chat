
import PersonaCard from "@/components/PersonaCard";

export default function Home() {
  const topics = [
    "React",
    "Next.js",
    "JavaScript",
    "Node.js",
    "Express",
    "MongoDB",
    "Docker",
    "System Design",
    "Career Advice",
    "AI",
    "DSA",
    "Interview Prep",
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Hero */}
      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-br from-indigo-700/30 via-slate-950 to-cyan-700/20" />

        <div className="relative mx-auto max-w-7xl px-6 py-24">

          <div className="mx-auto max-w-4xl text-center">

            <span className="rounded-full border border-indigo-400/40 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
              AI Powered Learning Experience
            </span>

            <h1 className="mt-8 text-6xl font-extrabold leading-tight">

              Learn Programming

              <br />

              From AI Mentors

            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300">

              Experience AI conversations inspired by the public teaching styles
              of Hitesh Choudhary and Piyush Garg. Ask coding questions,
              understand concepts, get roadmap guidance and improve your
              development skills.

            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-4">

              <a
                href="/chat?persona=hitesh"
                className="rounded-xl bg-indigo-600 px-8 py-4 font-semibold transition hover:bg-indigo-500"
              >
                Chat with Hitesh →
              </a>

              <a
                href="/chat?persona=piyush"
                className="rounded-xl border border-slate-600 px-8 py-4 font-semibold transition hover:bg-slate-800"
              >
                Chat with Piyush →
              </a>

            </div>

            <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <h2 className="text-3xl font-bold">2</h2>
                <p className="mt-2 text-slate-400">
                  AI Personas
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <h2 className="text-3xl font-bold">100+</h2>
                <p className="mt-2 text-slate-400">
                  Programming Topics
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <h2 className="text-3xl font-bold">24/7</h2>
                <p className="mt-2 text-slate-400">
                  Instant Responses
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <h2 className="text-3xl font-bold">AI</h2>
                <p className="mt-2 text-slate-400">
                  Powered by Gemini
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Features */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="text-center">

          <h2 className="text-4xl font-bold">
            Why Use This Platform?
          </h2>

          <p className="mt-4 text-slate-400">
            Learn in the style that suits you best.
          </p>

        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">

          {[
            {
              title: "Natural Conversations",
              desc: "Ask follow-up questions just like talking to a mentor.",
            },
            {
              title: "Context Aware",
              desc: "The assistant remembers previous messages during the conversation.",
            },
            {
              title: "Programming Focused",
              desc: "React, Node, Backend, Career, AI and System Design.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-1 hover:border-indigo-500"
            >
              <h3 className="text-2xl font-semibold">{item.title}</h3>

              <p className="mt-4 leading-7 text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* Mentors */}

      <section className="mx-auto max-w-7xl px-6 py-24">

    <div className="mx-auto max-w-3xl text-center">

        <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-400">

            Choose Your Mentor

        </span>

        <h2 className="mt-6 text-5xl font-bold">

            Meet Your AI Mentors

        </h2>

        <p className="mt-5 text-lg leading-8 text-slate-400">

            Experience personalized learning through AI personas inspired by
            publicly available teaching styles of renowned software educators.

        </p>

    </div>

    <div className="mt-20 grid gap-10 lg:grid-cols-2">

       <PersonaCard
  id="hitesh"
  image="/hitesh.jpg"
  name="Hitesh Choudhary"
  role="JavaScript • React • DSA • Career Guidance"
  description="Friendly mentor focused on practical learning, strong fundamentals and project-based development."
  tags={["JavaScript", "React", "Node.js", "Career", "AI", "DSA"]}
  accent="blue"
/>
<PersonaCard
  id="piyush"
  image="/piyush.jpg"
  name="Piyush Garg"
  role="Backend • DevOps • System Design • AI "
  description="Production-first mindset with expertise in backend engineering, Docker and scalable architecture."
  tags={["Node.js", "Docker", "DevOps", "System Design","AI"]}
  accent="purple"
/>

    </div>

</section>

      {/* Topics */}

      <section className="mx-auto max-w-6xl px-6 py-20">

        <h2 className="text-center text-4xl font-bold">

          Popular Topics

        </h2>

        <div className="mt-12 flex flex-wrap justify-center gap-4">

          {topics.map((topic) => (
            <span
              key={topic}
              className="rounded-full border border-slate-700 bg-slate-900 px-5 py-3 transition hover:border-indigo-500 hover:bg-indigo-500/10"
            >
              {topic}
            </span>
          ))}

        </div>

      </section>

      {/* Sample Chat */}

      <section className="mx-auto max-w-5xl px-6 pb-24">

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10">

          <h2 className="text-center text-3xl font-bold">

            Sample Conversation

          </h2>

          <div className="mt-10 space-y-6">

            <div className="ml-auto max-w-md rounded-2xl bg-indigo-600 p-4">

              How should I start learning React?

            </div>

            <div className="max-w-xl rounded-2xl bg-slate-800 p-5">

              Start with JavaScript fundamentals first. Once you're comfortable
              with variables, functions and asynchronous programming, move to
              React and begin building small projects rather than watching
              endless tutorials.

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

