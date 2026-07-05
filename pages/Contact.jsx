import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">

      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-12">

          <h1 className="text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-4 text-gray-600">
            We'd love to hear from you.
          </p>

        </div>

        <div className="bg-white p-10 rounded-3xl shadow-xl">

          <div className="grid md:grid-cols-2 gap-8">

            <div>

              <label>Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full mt-2 p-4 border rounded-xl"
              />

            </div>

            <div>

              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full mt-2 p-4 border rounded-xl"
              />

            </div>

          </div>

          <div className="mt-6">

            <label>Message</label>

            <textarea
              rows="6"
              placeholder="Write your message..."
              className="w-full mt-2 p-4 border rounded-xl"
            />

          </div>

          <button className="mt-8 bg-blue-600 text-white px-10 py-4 rounded-xl">
            Send Message
          </button>

        </div>

        {/* Social Links */}

        <div className="flex justify-center gap-10 mt-12">

          <FaGithub
            className="text-4xl text-gray-700 cursor-pointer"
          />

          <FaLinkedin
            className="text-4xl text-blue-600 cursor-pointer"
          />

          <FaEnvelope
            className="text-4xl text-red-500 cursor-pointer"
          />

        </div>

      </div>

    </div>
  );
}