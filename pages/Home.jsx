import { Link } from "react-router-dom";
import { FaFileAlt, FaSearch, FaChartLine } from "react-icons/fa";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          <h1 className="text-3xl font-bold text-blue-600">
            ATS Resume Checker
          </h1>

          <div className="hidden md:flex gap-8 font-medium">
            <Link to="/">Home</Link>
            <Link to="/upload">Upload</Link>
            <Link to="/analysis">Analysis</Link>
            <Link to="/suggestions">Suggestions</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <Link
            to="/login"
            className="bg-blue-600 text-white px-5 py-2 rounded-xl"
          >
            Login
          </Link>
             <Link
            to="/login"
            className="bg-blue-600 text-white px-5 py-2 rounded-xl"
          >
            Register
          </Link>

        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}
          <div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-slate-800">
              Optimize Your
              <br />
              Resume For
              <span className="text-blue-600">
                {" "}ATS Success
              </span>
            </h1>

            <p className="mt-8 text-xl text-slate-600 leading-relaxed">
              Upload your resume and instantly get ATS score,
              missing skills analysis, keyword optimization,
              and improvement suggestions.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                to="/upload"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold"
              >
                Upload Resume
              </Link>

              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-semibold">
                View Demo
              </button>

            </div>

          </div>

          {/* Right Dashboard */}
          <div className="bg-white rounded-3xl shadow-xl p-8">

            <div className="flex justify-between items-center">

              <h2 className="text-3xl font-bold">
                Resume Score
              </h2>

              <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full">
                Excellent
              </span>

            </div>

            <div className="flex justify-center py-10">

              <div className="w-44 h-44 rounded-full border-[16px] border-blue-500 flex justify-center items-center">

                <div className="text-center">
                  <h1 className="text-5xl font-bold">
                    88
                  </h1>

                  <p className="text-slate-500">
                    ATS Score
                  </p>
                </div>

              </div>

            </div>

            <div className="space-y-6">

              <div>

                <div className="flex justify-between mb-2">
                  <span>Keyword Match</span>
                  <span>90%</span>
                </div>

                <div className="h-4 bg-gray-200 rounded-full">
                  <div className="h-4 w-[90%] bg-blue-500 rounded-full"></div>
                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">
                  <span>Skills Match</span>
                  <span>85%</span>
                </div>

                <div className="h-4 bg-gray-200 rounded-full">
                  <div className="h-4 w-[85%] bg-purple-500 rounded-full"></div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
            <h2 className="text-5xl font-bold text-blue-600">
              50K+
            </h2>
            <p className="mt-2 text-slate-600">
              Resumes Analyzed
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
            <h2 className="text-5xl font-bold text-purple-600">
              95%
            </h2>
            <p className="mt-2 text-slate-600">
              Accuracy
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
            <h2 className="text-5xl font-bold text-green-600">
              500+
            </h2>
            <p className="mt-2 text-slate-600">
              Skills Database
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
            <h2 className="text-5xl font-bold text-orange-500">
              24/7
            </h2>
            <p className="mt-2 text-slate-600">
              Analysis
            </p>
          </div>

        </div>

      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-5xl font-bold text-center mb-16">
          Powerful ATS Features
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <FaFileAlt
              className="text-blue-600 mb-5"
              size={55}
            />

            <h3 className="text-3xl font-bold">
              Resume Parsing
            </h3>

            <p className="mt-4 text-slate-600">
              Analyze resume structure and ATS compatibility.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <FaSearch
              className="text-purple-600 mb-5"
              size={55}
            />

            <h3 className="text-3xl font-bold">
              Missing Skills
            </h3>

            <p className="mt-4 text-slate-600">
              Detect missing keywords and technologies.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <FaChartLine
              className="text-green-600 mb-5"
              size={55}
            />

            <h3 className="text-3xl font-bold">
              ATS Score
            </h3>

            <p className="mt-4 text-slate-600">
              Get detailed ATS score with recommendations.
            </p>

          </div>

        </div>

      </section>
      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="bg-blue-600 text-white rounded-3xl p-12 text-center">

          <h2 className="text-4xl font-bold">
            Ready To Improve Your Resume?
          </h2>

          <p className="mt-4 text-lg">
            Upload your resume and get instant ATS feedback.
          </p>

          <Link
            to="/upload"
            className="inline-block mt-8 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold"
          >
            Get Started
          </Link>

        </div>

      </section>

      {/* Footer */}
      <Footer />

    </div>
  );
}