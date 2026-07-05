import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
} from "react-icons/fa";

export default function Analysis() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold">
            Resume Analysis Dashboard
          </h1>

          <p className="text-gray-600 mt-3 text-lg">
            Complete ATS Resume Performance Report
          </p>
        </div>

        {/* Score Cards */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h3 className="text-gray-500">
              ATS Score
            </h3>

            <div className="flex justify-center mt-5">
              <div className="w-36 h-36 rounded-full border-[14px] border-green-500 flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-4xl font-bold">
                    88
                  </h1>
                  <p className="text-gray-500">
                    Excellent
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-gray-500">
              Keyword Match
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-blue-600">
              92%
            </h1>

            <div className="mt-4 bg-gray-200 h-3 rounded-full">
              <div className="bg-blue-600 h-3 rounded-full w-[92%]"></div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-gray-500">
              Skills Match
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-purple-600">
              85%
            </h1>

            <div className="mt-4 bg-gray-200 h-3 rounded-full">
              <div className="bg-purple-600 h-3 rounded-full w-[85%]"></div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-gray-500">
              Formatting
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-green-600">
              95%
            </h1>

            <div className="mt-4 bg-gray-200 h-3 rounded-full">
              <div className="bg-green-600 h-3 rounded-full w-[95%]"></div>
            </div>
          </div>

        </div>

        {/* Resume Overview */}
        <div className="grid lg:grid-cols-2 gap-8 mt-10">

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <h2 className="text-3xl font-bold mb-6">
              Resume Summary
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between">
                <span>Candidate Name</span>
                <span className="font-bold">
                  John Doe
                </span>
              </div>

              <div className="flex justify-between">
                <span>Experience</span>
                <span className="font-bold">
                  2 Years
                </span>
              </div>

              <div className="flex justify-between">
                <span>Education</span>
                <span className="font-bold">
                  B.Sc Computer Science
                </span>
              </div>

              <div className="flex justify-between">
                <span>Total Skills</span>
                <span className="font-bold">
                  15
                </span>
              </div>

              <div className="flex justify-between">
                <span>Projects</span>
                <span className="font-bold">
                  4
                </span>
              </div>

            </div>

          </div>

          {/* Missing Skills */}
          <div className="bg-white rounded-3xl shadow-xl p-8">

            <h2 className="text-3xl font-bold mb-6">
              Missing Skills
            </h2>

            <div className="flex flex-wrap gap-3">

              <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full">
                TypeScript
              </span>

              <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full">
                Redux
              </span>

              <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full">
                Docker
              </span>

              <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full">
                AWS
              </span>

              <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full">
                CI/CD
              </span>

              <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full">
                Jest
              </span>

            </div>

          </div>

        </div>

        {/* Suggestions */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mt-10">

          <h2 className="text-3xl font-bold mb-8">
            ATS Suggestions
          </h2>

          <div className="space-y-5">

            <div className="flex items-center gap-4">
              <FaCheckCircle
                className="text-green-500"
                size={24}
              />
              <p>
                Add more measurable achievements with numbers.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <FaExclamationTriangle
                className="text-yellow-500"
                size={24}
              />
              <p>
                Include TypeScript and Redux skills.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <FaExclamationTriangle
                className="text-yellow-500"
                size={24}
              />
              <p>
                Improve keyword density for React Developer roles.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <FaTimesCircle
                className="text-red-500"
                size={24}
              />
              <p>
                Add certifications section to increase ATS score.
              </p>
            </div>

          </div>

        </div>

        {/* Skills Breakdown */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-3xl shadow-xl">
            <h3 className="font-bold text-xl mb-4">
              Frontend
            </h3>

            <div className="space-y-3">
              <p>React.js</p>
              <p>JavaScript</p>
              <p>HTML5</p>
              <p>CSS3</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl">
            <h3 className="font-bold text-xl mb-4">
              Backend
            </h3>

            <div className="space-y-3">
              <p>Node.js</p>
              <p>Express.js</p>
              <p>REST API</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl">
            <h3 className="font-bold text-xl mb-4">
              Database
            </h3>

            <div className="space-y-3">
              <p>MongoDB</p>
              <p>MySQL</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}