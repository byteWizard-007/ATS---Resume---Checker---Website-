import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaLightbulb,
  FaRocket,
  FaAward,
} from "react-icons/fa";

export default function SuggestionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold">
            ATS Improvement Suggestions
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            Improve your resume score and increase interview chances.
          </p>
        </div>

        {/* Score Improvement */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">

          <div className="flex items-center gap-4 mb-6">
            <FaRocket size={35} className="text-blue-600" />
            <h2 className="text-3xl font-bold">
              Score Improvement Plan
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-green-600">
                Current Score
              </h3>
              <h1 className="text-5xl font-bold mt-4">
                88
              </h1>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-blue-600">
                Possible Score
              </h3>
              <h1 className="text-5xl font-bold mt-4">
                96
              </h1>
            </div>

            <div className="bg-purple-50 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-purple-600">
                Improvement
              </h3>
              <h1 className="text-5xl font-bold mt-4">
                +8
              </h1>
            </div>

          </div>

        </div>

        {/* Missing Skills */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">

          <h2 className="text-3xl font-bold mb-8">
            Missing Skills
          </h2>

          <div className="flex flex-wrap gap-4">

            <span className="bg-red-100 text-red-600 px-5 py-3 rounded-full">
              TypeScript
            </span>

            <span className="bg-red-100 text-red-600 px-5 py-3 rounded-full">
              Redux Toolkit
            </span>

            <span className="bg-red-100 text-red-600 px-5 py-3 rounded-full">
              Docker
            </span>

            <span className="bg-red-100 text-red-600 px-5 py-3 rounded-full">
              AWS
            </span>

            <span className="bg-red-100 text-red-600 px-5 py-3 rounded-full">
              CI/CD
            </span>

            <span className="bg-red-100 text-red-600 px-5 py-3 rounded-full">
              Jest
            </span>

          </div>

        </div>

        {/* Suggestions List */}
        <div className="grid lg:grid-cols-2 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow-xl">

            <div className="flex items-center gap-3 mb-5">
              <FaCheckCircle
                size={28}
                className="text-green-500"
              />

              <h2 className="text-2xl font-bold">
                High Priority
              </h2>
            </div>

            <div className="space-y-5">

              <div className="bg-green-50 p-5 rounded-xl">
                Add measurable achievements with percentages.
              </div>

              <div className="bg-green-50 p-5 rounded-xl">
                Include React projects with live links.
              </div>

              <div className="bg-green-50 p-5 rounded-xl">
                Add TypeScript skills section.
              </div>

              <div className="bg-green-50 p-5 rounded-xl">
                Add certifications.
              </div>

            </div>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">

            <div className="flex items-center gap-3 mb-5">
              <FaExclamationTriangle
                size={28}
                className="text-yellow-500"
              />

              <h2 className="text-2xl font-bold">
                Medium Priority
              </h2>
            </div>

            <div className="space-y-5">

              <div className="bg-yellow-50 p-5 rounded-xl">
                Improve keyword density.
              </div>

              <div className="bg-yellow-50 p-5 rounded-xl">
                Add internship experience.
              </div>

              <div className="bg-yellow-50 p-5 rounded-xl">
                Add GitHub profile link.
              </div>

              <div className="bg-yellow-50 p-5 rounded-xl">
                Add portfolio website URL.
              </div>

            </div>

          </div>

        </div>

        {/* ATS Tips */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mt-10">

          <div className="flex items-center gap-4 mb-6">
            <FaLightbulb
              size={30}
              className="text-orange-500"
            />

            <h2 className="text-3xl font-bold">
              ATS Optimization Tips
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-blue-50 p-6 rounded-2xl">
              <h3 className="font-bold text-xl mb-3">
                Keywords
              </h3>

              <p>
                Match job description keywords naturally.
              </p>
            </div>

            <div className="bg-purple-50 p-6 rounded-2xl">
              <h3 className="font-bold text-xl mb-3">
                Formatting
              </h3>

              <p>
                Use simple ATS-friendly layouts.
              </p>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="font-bold text-xl mb-3">
                Experience
              </h3>

              <p>
                Highlight achievements with numbers.
              </p>
            </div>

          </div>

        </div>

        {/* Premium Card */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-3xl p-10 mt-10">

          <div className="flex items-center gap-4">

            <FaAward size={45} />

            <div>
              <h2 className="text-3xl font-bold">
                Resume Strength
              </h2>

              <p className="mt-2">
                Your resume is above average and has strong ATS compatibility.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}