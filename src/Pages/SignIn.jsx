import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { supabase } from "../SupabaseClient";

export const SignIn = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password,
    });

    if (error) {
      alert("Please enter correct Email & Password!");
      console.log(error);
    }
    if (data.user.aud === "authenticated") {
      alert("Successfully Logged In!");
      navigate("/");
    }

    setFormData({
      email: "",
      password: "",
    });
  };

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/`,
      },
    });
    if (error) {
      console.log(error);
    }
    // if (data.user) {
    //   setUserSession(data);
    // }
  };

  return (
    <section className="flex h-screen min-h-screen w-full items-center justify-center">
      <div className="flex w-full flex-col items-center justify-center p-2">
        <div className="flex w-full max-w-sm flex-col items-center gap-2 rounded border border-neutral-300 bg-neutral-100 p-4">
          <h2 className="text-2xl font-bold text-neutral-800 antialiased">
            Sign In
          </h2>
          <form
            onSubmit={handleFormSubmit}
            className="flex w-full flex-col gap-2 p-4"
          >
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, [e.target.name]: e.target.value })
              }
              className="rounded border border-neutral-400 px-3 py-2 text-sm transition duration-300 focus:border-none focus:bg-neutral-50 focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 focus:outline-none"
            />
            <input
              type="password"
              name="password"
              placeholder="Enter Your Password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, [e.target.name]: e.target.value })
              }
              className="rounded border border-neutral-400 px-3 py-2 text-sm transition duration-300 focus:border-none focus:bg-neutral-50 focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 focus:outline-none"
            />
            <span>
              <NavLink
                to="/forgetpassword"
                className="p-1 text-sm text-neutral-500"
              >
                Forget Password?
              </NavLink>
            </span>

            <button
              type="submit"
              className="text-md w-full cursor-pointer rounded bg-neutral-700 px-4 py-2 text-white transition duration-300 hover:scale-[1.03] active:scale-95"
            >
              Sign In
            </button>
          </form>

          <p className="-mt-2">--- or ---</p>

          <button
            onClick={handleGoogleLogin}
            type="button"
            className="text-md flex w-full max-w-[90%] cursor-pointer items-center justify-center gap-4 rounded border border-neutral-500 px-4 py-2 transition duration-300 hover:scale-[1.03] active:scale-95"
          >
            <FcGoogle size={22} />
            <span>Sign In with Google</span>
          </button>
        </div>
        <p className="mt-3 text-sm text-neutral-700">
          Don't have an Account? {""}
          <NavLink
            to="/signup"
            className="underline transition duration-300 hover:no-underline"
          >
            Sign Up
          </NavLink>
        </p>
      </div>
    </section>
  );
};
