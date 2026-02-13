import Link from "next/link";

export default function JourneyPage() {
  return (
    <section className="min-h-screen text-white flex items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-yellow-500 mb-6">
          Journey To Valhalla
        </h1>

        <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
          A transformative couple’s experience designed to strengthen bonds,
          ignite passion, and create unforgettable memories together.
        </p>

        <Link
          href="/"
          className="inline-block bg-yellow-500 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 transition"
        >
          Back To Home
        </Link>
      </div>
    </section>
  );
}
