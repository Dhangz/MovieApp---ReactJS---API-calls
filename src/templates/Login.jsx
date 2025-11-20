import { useGoogleLogin } from "@react-oauth/google";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthProvider";
import { useState, useEffect } from "react";

export default function Login() {
  const navigate = useNavigate();
  const { login, user } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);


  if (user){
    return <Navigate to={'/'} />
  }


  const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Please fill in both fields.");
      return;
    }

    const userData = {
      username: username,
      password: password
    };

    login(userData);
    navigate("/");
  };

  const handleGoogleSuccess = async (tokenResponse) => {
    try {
      const res = await fetch(
        `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenResponse.access_token}`
      );
      const userInfo = await res.json();
      login(userInfo);
      navigate("/");
    } catch (error) {
      console.error("Google login error:", error);
    }
  };

  const handleGoogleError = () => {
    console.error("Google Login Failed");
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: handleGoogleSuccess,

    onError: handleGoogleError,
  });

  return (
    <main className="w-full h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-sm w-full text-gray-600 space-y-8 mt-12">
        <div className="text-center">
          <div className=" space-y-2">
            <h3 className="text-indigo-600 text-2xl font-bold sm:text-3xl">
              Log in to your account
            </h3>
            <p className="">
              Don't have an account?
              <a
                href="javascript:void(0)"
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                Sign up
              </a>
            </p>
          </div>
        </div>
        <form onSubmit={handleLogin}>
          <div>
            <label className="font-medium"> Username </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter you Username"
              required
              className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
            />
          </div>
          <div>
            <label className="font-medium"> Password </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter you Password"
              required
              className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg"
            />
          </div>
          <button
            type="submit"
            className="w-full mt-4 px-4 py-2 text-white font-medium bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-600 rounded-lg duration-150"
          >
            Sign in
          </button>
        </form>
        <div className="relative">
          <span className="block w-full h-px bg-gray-300"></span>
          <p className="inline-block w-fit text-sm bg-white px-2 absolute -top-2 inset-x-0 mx-auto">
            Or continue with
          </p>
        </div>
        <div className="space-y-4 text-sm font-medium">
          {/* <!-- Google Button --> */}
          <button
            onClick={() => loginWithGoogle()}
            className="w-full flex items-center justify-center gap-x-3 py-2.5 border rounded-lg bg-gray-800 hover:bg-gray-900 duration-150 active:bg-gray-900"
          >
            {/* <!-- SVG for Google --> */}
            <img
              src="https://raw.githubusercontent.com/sidiDev/remote-assets/7cd06bf1d8859c578c2efbfda2c68bd6bedc66d8/google-icon.svg"
              alt="Google"
              className="w-5 h-5"
            />
            {/* <!-- Comment: Google Icon SVG here --> */}
            Continue with Google
          </button>
        </div>
        <div className="text-center">
          <a
            href="javascript:void(0)"
            className="text-indigo-600 hover:text-indigo-500"
          >
            Forgot password?
          </a>
        </div>
      </div>
    </main>
  );
}
