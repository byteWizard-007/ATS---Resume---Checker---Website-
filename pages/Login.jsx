export default function Login() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-100 to-purple-100">

      <div className="bg-white p-10 rounded-3xl shadow-2xl w-[450px]">

        <h1 className="text-4xl font-bold text-center mb-8">
          Welcome Back
        </h1>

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

        <button className="w-full bg-blue-600 text-white p-4 rounded-xl">
          Login
        </button>

      </div>
    </div>
  );
}