import { useState } from "react";
import { motion } from "framer-motion";
import { FaCloudUploadAlt, FaFilePdf } from "react-icons/fa";

export default function UploadResume() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold">
            Upload Your Resume
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Get ATS Score, Missing Skills & Expert Suggestions
          </p>
        </div>

        {/* Upload Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-10"
        >
          <div className="border-4 border-dashed border-blue-300 rounded-3xl p-16 text-center hover:border-blue-500 transition">

            <FaCloudUploadAlt
              className="mx-auto text-blue-600 mb-5"
              size={80}
            />

            <h2 className="text-3xl font-bold">
              Drag & Drop Resume Here
            </h2>

            <p className="text-gray-500 mt-3">
              PDF, DOC, DOCX Supported
            </p>

            <label className="inline-block mt-8 cursor-pointer">
              <input
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
              />

              <span className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700">
                Choose Resume
              </span>
            </label>
          </div>

          {file && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-10"
            >
              <div className="bg-blue-50 p-6 rounded-2xl flex items-center justify-between">

                <div className="flex items-center gap-4">
                  <FaFilePdf
                    className="text-red-500"
                    size={40}
                  />

                  <div>
                    <h3 className="font-bold">
                      {file.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>

                <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full">
                  Ready
                </span>
              </div>

              {/* Progress */}
              <div className="mt-8">
                <div className="flex justify-between mb-2">
                  <span>Upload Progress</span>
                  <span>100%</span>
                </div>

                <div className="bg-gray-200 h-4 rounded-full">
                  <div className="bg-blue-600 h-4 rounded-full w-full"></div>
                </div>
              </div>

              <button
                className="w-full mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition"
              >
                Analyze Resume
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-blue-600">
              ATS Score
            </h3>

            <p className="mt-2 text-gray-600">
              Analyze resume ATS compatibility instantly.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-purple-600">
              Missing Skills
            </h3>

            <p className="mt-2 text-gray-600">
              Find important keywords recruiters expect.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-green-600">
              Suggestions
            </h3>

            <p className="mt-2 text-gray-600">
              Improve your resume with AI-powered feedback.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}