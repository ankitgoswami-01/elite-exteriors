import Link from "next/link";

export default function OdinsHallPage() {
  return (
    <section className="min-h-screen  text-white flex items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-yellow-500 mb-6">
          Odin's Hall
        </h1>

        <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
          A powerful men's experience focused on strength, brotherhood,
          discipline, and personal evolution.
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
