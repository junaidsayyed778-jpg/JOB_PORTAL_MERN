import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ReactTyped } from "react-typed";

const HeroSection = () => {
  const { user } = useSelector((state) => state.user);

  const showAdminCards = () => {
    if (user?.role === "Admin") {
      return (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
          
          <Link
            to="/admin/users"
            className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl p-6 flex flex-col items-center text-center hover:-translate-y-2"
          >
            <h3 className="text-xl font-semibold text-gray-800">
              Manage Recruiters
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              View, add, or remove company recruiters.
            </p>
          </Link>

          <Link
            to="/admin/users"
            className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl p-6 flex flex-col items-center text-center hover:-translate-y-2"
          >
            <h3 className="text-xl font-semibold text-gray-800">
              Manage Job Seekers
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Review or deactivate job seeker profiles.
            </p>
          </Link>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <Toaster position="top-center" />

      <section
        className="relative min-h-screen flex items-center justify-center px-6 py-20 lg:px-8 bg-cover bg-center"
        style={{
          backgroundImage: "url('/img/download.jfif')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center text-white">

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Bridging You to Your Future
          </h1>

          {/* Typed Text */}
          <div className="mt-4 text-2xl font-semibold text-teal-300">
            <ReactTyped
              strings={[
                "Dream Job Awaits...",
                "Find Opportunities...",
                "Grow Your Career...",
                "Start Your Journey...",
              ]}
              typeSpeed={60}
              backSpeed={30}
              loop
            />
          </div>

          {/* Subtitle */}
          <p className="mt-6 text-lg max-w-2xl text-gray-200">
            Find the career that moves you. Discover top roles across industries —
            fast, easy, and free.
          </p>

          {/* Job Seeker Buttons */}
          {user?.role === "Job Seeker" && (
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/resume-builder"
                className="px-6 py-3 bg-gradient-to-r from-rose-400 to-sky-500 text-white font-semibold rounded-lg shadow hover:scale-105 transition duration-300"
              >
                ✨ Build Your Resume
              </Link>

              <Link
                to="/jobs"
                className="px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition duration-300"
              >
                Explore Jobs →
              </Link>
            </div>
          )}

          {/* Admin Cards */}
          {showAdminCards()}
        </div>
      </section>
    </>
  );
};

export default HeroSection;
