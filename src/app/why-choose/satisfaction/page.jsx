import Link from "next/link";

export default function SatisfactionPage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <div className="bg-emerald-700 text-white py-20 px-6 text-center demo">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">
          Satisfaction Guaranteed
        </h1>
        <p className="max-w-2xl mx-auto text-lg opacity-90">
          Your healing journey matters to us. We are committed to ensuring
          every client feels supported, heard, and empowered.
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Image */}
        <div>
          <img
            src="/images/satisfaction.jpg"
            alt="Client Satisfaction"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-800">
            Our Commitment to You
          </h2>

          <ul className="space-y-4 text-gray-600">
            <li>✔ Personalized care & attention</li>
            <li>✔ Transparent communication</li>
            <li>✔ Continuous progress tracking</li>
            <li>✔ Safe and supportive environment</li>
            <li>✔ Long-term wellness focus</li>
          </ul>

          <div className="mt-8">
            <Link
              href="/"
              className="bg-emerald-700 text-white px-6 py-3 rounded-lg hover:bg-emerald-800 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
