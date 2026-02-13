import Link from "next/link";

export default function ProfessionalsPage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <div className="bg-blue-700 text-white py-20 px-6 text-center demo ">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">
          Top-Rated Professionals
        </h1>
        <p className="max-w-2xl mx-auto text-lg opacity-90">
          Our experienced and certified professionals are dedicated to
          providing compassionate, trauma-informed care tailored to your needs.
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-800">
            Why Trust Our Experts?
          </h2>

          <ul className="space-y-4 text-gray-600">
            <li>✔ Licensed & certified professionals</li>
            <li>✔ Years of hands-on clinical experience</li>
            <li>✔ Trauma-informed therapy approach</li>
            <li>✔ Compassionate and confidential care</li>
            <li>✔ Focus on long-term transformation</li>
          </ul>

          <div className="mt-8">
            <Link
              href="/"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div>
          <img
            src="/images/healing.avif"
            alt="Professional Care"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>

      </div>
    </div>
  );
}
