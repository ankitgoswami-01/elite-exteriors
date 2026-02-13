import Link from "next/link";

export default function TraumaCarePage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <div className="bg-green-700 text-white py-20 px-6 text-center demo">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">
          Best in Trauma & Empowerment Care
        </h1>
        <p className="max-w-2xl mx-auto text-lg opacity-90">
          We provide professional trauma-informed care that helps individuals
          heal, rebuild confidence, and regain control of their lives.
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-800 ">
            Why Choose Our Trauma Care
          </h2>

          <ul className="space-y-4 text-gray-600">
            <li>✔ Certified trauma specialists</li>
            <li>✔ Safe & confidential environment</li>
            <li>✔ Personalized recovery programs</li>
            <li>✔ Emotional empowerment strategies</li>
            <li>✔ Long-term growth & transformation focus</li>
          </ul>

          <div className="mt-8">
            <Link
              href="/"
              className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div>
          <img
            src="/images/trauma-care.jpg"
            alt="Trauma Care"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>

      </div>
    </div>
  );
}
