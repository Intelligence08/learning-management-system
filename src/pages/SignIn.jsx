import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { faHome } from "@fortawesome/free-regular-svg-icons";

import element1 from "../../public/Images/element-01.png";
import element2 from "../../public/Images/element-02.png";
import element3 from "../../public/Images/element-03.png";
import element4 from "../../public/Images/element-04.png";
import element5 from "../../public/Images/element-05.png";
import learningImage from "../../public/Images/learning_image.png";

const SignIn = () => {
  return (
    <>
      {/* ================= Banner Section ================= */}
      <div className="section-banner bg-[#f3f9ff] h-[400px] py-[50px] lg:py-[90px] flex flex-col justify-center items-center relative overflow-hidden">
        <h1 className="chakrapetch-font font-bold text-5xl lg:text-6xl mb-5 text-[#222e48]">
          Sign In
        </h1>

        <ul className="flex items-center gap-2">
          <li>
            <Link to="/" className="flex items-center gap-1 text-[#404a60] hover:text-[#076dcd] transition">
              <FontAwesomeIcon icon={faHome} />
              <span className="text-sm">Home</span>
            </Link>
          </li>
          /
          <li>
            <span className="text-sm text-[#f37739]">Sign In</span>
          </li>
        </ul>

        {/* Decorative Elements */}
        <img src={element1} alt="" className="absolute left-20 top-20 hidden md:block" />
        <img src={element2} alt="" className="absolute left-10 bottom-20 hidden md:block" />
        <img src={element3} alt="" className="absolute right-40 bottom-10 hidden lg:block" />
        <img src={element4} alt="" className="absolute right-20 top-20 hidden lg:block" />
        <img src={element5} alt="" className="absolute right-10 top-40 w-5 hidden sm:block" />
      </div>

      {/* ================= Main Section ================= */}
      <div className="px-[5%] lg:px-[12%] py-[60px] w-full flex flex-col lg:flex-row gap-10 items-center">

        {/* ================= Form Section ================= */}
        <div className="lg:w-1/2 w-full">
          <form className="w-full bg-white border border-[#ebecef] p-10 rounded-2xl shadow-md">

            <h2 className="text-[#222e48] text-3xl font-semibold mb-2">
              Welcome Back
            </h2>
            <p className="text-[#404a60] text-sm mb-6">
              Sign in to your account and join us
            </p>

            {/* Email */}
            <div className="flex flex-col mb-5">
              <label className="text-[#404a60] font-medium mb-2 text-sm">
                Enter Email ID
              </label>
              <input
                type="email"
                placeholder="Enter your email..."
                required
                className="h-[45px] border border-[#ebecef] bg-white px-4 rounded-lg outline-none focus:ring-2 focus:ring-[#076dcd] transition"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col mb-3">
              <label className="text-[#404a60] font-medium mb-2 text-sm">
                Enter Your Password
              </label>
              <input
                type="password"
                placeholder="Enter your password..."
                required
                className="h-[45px] border border-[#ebecef] bg-white px-4 rounded-lg outline-none focus:ring-2 focus:ring-[#076dcd] transition"
              />
            </div>

            {/* Forgot + Signup */}
            <div className="flex justify-between items-center mb-8 text-sm">
              <Link to="#" className="text-[#ff9f29] hover:underline">
                Forget Password?
              </Link>

              <p className="text-[#404a60]">
                Don’t have an account?{" "}
                <Link to="/signup" className="text-[#076dcd] font-medium hover:underline">
                  Sign Up
                </Link>
              </p>
            </div>

            {/* ================= Modern Gradient Button ================= */}
            <div>
              <button
                type="submit"
                className="
                  group relative w-full
                  inline-flex items-center justify-center
                  px-8 py-3
                  text-sm font-semibold text-white
                  rounded-full
                  bg-gradient-to-r from-[#076dcd] to-[#0a4fa3]
                  shadow-lg
                  overflow-hidden
                  transition-all duration-300 ease-in-out
                  hover:shadow-xl hover:-translate-y-1
                  active:scale-95
                "
              >
                <span className="relative z-10 flex items-center gap-2">
                  Sign In
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 7l-10 10M17 7H7m10 0v10"
                    />
                  </svg>
                </span>

                {/* Glow Hover Effect */}
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300"></span>
              </button>
            </div>
          </form>
        </div>

        {/* ================= Image Section ================= */}
        <div className="lg:w-1/2 w-full flex justify-center">
          <div className="bg-[#f3f9ff] rounded-full w-[300px] sm:w-[450px] lg:w-[550px] aspect-square p-6 flex items-center justify-center shadow-inner">
            <img
              src={learningImage}
              alt="learning"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;