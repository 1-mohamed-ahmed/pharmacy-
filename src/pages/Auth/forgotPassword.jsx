import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Pill } from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-600 p-3 rounded-xl">
            <Pill className="text-white" size={30} />
          </div>
        </div>

        {!submitted ? (
          <>
            <h1 className="text-2xl font-bold text-gray-800 text-center">
              Forgot Password?
            </h1>

            <p className="text-gray-500 text-center mt-3 mb-8">
              Enter your email address and we'll help you reset your password.
            </p>

            <form onSubmit={handleSubmit}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg mt-6 hover:bg-green-700 transition font-medium"
              >
                Send Reset Link
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5">
              <Mail size={30} className="text-green-600" />
            </div>

            <h1 className="text-2xl font-bold text-gray-800">
              Request Submitted!
            </h1>

            <p className="text-gray-500 mt-4">
              This is a demo page. No reset email has actually been sent.
            </p>

            <button
              onClick={() => {
                setSubmitted(false);
                setEmail("");
              }}
              className="text-green-600 font-medium mt-5 hover:underline"
            >
              Try Another Email
            </button>
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-green-600 transition"
          >
            <ArrowLeft size={18} />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
