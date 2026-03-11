import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { supabase } from "../SupabaseClient";

export const UpdatePassword = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase.auth.updateUser({
      email: formData.email,
      password: formData.password,
      options: {
        emailRedirectTo: `${window.location.origin}/signin`,
      },
    });

    if (error) {
      console.log(error);
    }
    if (data) {
      alert("Updated Successfully!");
      navigate("/signin");
    }

    setFormData({
      email: "",
      password: "",
    });
  };
  return (
    <section className="flex h-screen min-h-screen w-full items-center justify-center">
      <div className="flex w-full flex-col items-center justify-center p-2">
        <div className="flex w-full max-w-sm flex-col items-center gap-2 rounded border border-neutral-300 bg-neutral-100 p-4">
          <h2 className="text-2xl font-bold text-neutral-800 antialiased">
            Updata Your Password
          </h2>
          <p className="px-4 text-xs text-neutral-600">
            Enter Your New Password
          </p>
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
              placeholder="Enter Your New Password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, [e.target.name]: e.target.value })
              }
              className="rounded border border-neutral-400 px-3 py-2 text-sm transition duration-300 focus:border-none focus:bg-neutral-50 focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 focus:outline-none"
            />

            <button
              type="submit"
              className="text-md w-full cursor-pointer rounded bg-neutral-700 px-4 py-2 text-white transition duration-300 hover:scale-[1.03] active:scale-95"
            >
              Update
            </button>
          </form>
        </div>
        <p className="mt-3 text-sm text-neutral-700">
          Back to Sign In Page! {""}
          <NavLink
            to="/signin"
            className="underline transition duration-300 hover:no-underline"
          >
            Sign In
          </NavLink>
        </p>
      </div>
    </section>
  );
};
