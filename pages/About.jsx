import {
  FaRobot,
  FaFileAlt,
  FaSearch,
  FaChartLine,
} from "react-icons/fa";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">

      {/* Hero */}
      <section className="py-20 text-center">

        <h1 className="text-6xl font-bold">
          What is ATS?
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
          ATS (Applicant Tracking System) is software used by recruiters
          to scan, filter, and rank resumes before they reach human recruiters.
        </p>

      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <FaRobot className="text-blue-600 text-5xl mb-5" />
            <h3 className="text-2xl font-bold">
              AI Screening
            </h3>
            <p className="mt-3 text-gray-600">
              ATS automatically scans resumes.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <FaSearch className="text-purple-600 text-5xl mb-5" />
            <h3 className="text-2xl font-bold">
              Keyword Matching
            </h3>
            <p className="mt-3 text-gray-600">
              Checks important job-related keywords.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <FaFileAlt className="text-green-600 text-5xl mb-5" />
            <h3 className="text-2xl font-bold">
              Resume Parsing
            </h3>
            <p className="mt-3 text-gray-600">
              Extracts skills and experience.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <FaChartLine className="text-orange-500 text-5xl mb-5" />
            <h3 className="text-2xl font-bold">
              Ranking
            </h3>
            <p className="mt-3 text-gray-600">
              Ranks candidates based on ATS score.
            </p>
          </div>

        </div>

      </section>

      {/* Why ATS Rejects */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <h2 className="text-4xl font-bold text-center mb-12">
          Why ATS Rejects Resumes
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            ❌ Missing Keywords
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            ❌ Poor Formatting
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            ❌ Missing Skills Section
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            ❌ Unsupported Resume Layout
          </div>

        </div>

      </section>

    </div>
  );
}