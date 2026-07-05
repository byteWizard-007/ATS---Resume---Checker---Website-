export default function Register() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-purple-100 to-pink-100">

      <div className="bg-white p-10 rounded-3xl shadow-2xl w-[500px]">

        <h1 className="text-4xl font-bold text-center mb-8">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-4 border rounded-xl mb-5"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-4 border rounded-xl mb-5"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-4 border rounded-xl mb-5"
        />

        <button className="w-full bg-purple-600 text-white p-4 rounded-xl">
          Register
        </button>

      </div>
    </div>
  );
}