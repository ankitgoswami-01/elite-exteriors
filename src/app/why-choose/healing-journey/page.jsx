import Link from "next/link";

export default function HealingJourneyPage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <div className="bg-purple-700 text-white py-20 px-6 text-center demo  ">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">
          Passionate About Your Healing Journey
        </h1>
        <p className="max-w-2xl mx-auto text-lg opacity-90">
          Healing is personal — and so is our approach. We are dedicated to
          guiding you toward emotional strength, clarity, and empowerment.
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Image */}
        <div>
          <img
            src="/images/healing.jpg"
            alt="Healing Journey"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-800">
            Our Healing Philosophy
          </h2>

          <ul className="space-y-4 text-gray-600">
            <li>✔ Individual-focused care plans</li>
            <li>✔ Emotional & mental resilience building</li>
            <li>✔ Compassionate listening environment</li>
            <li>✔ Confidence & self-worth empowerment</li>
            <li>✔ Ongoing guidance and support</li>
          </ul>

          <div className="mt-8">
            <Link
              href="/"
              className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
