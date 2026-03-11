import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../../SupabaseClient";

export const Header = ({ userSession }) => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.log(error);
    } else {
      navigate("/signin");
    }
  };

  return (
    <header className="flex h-20 items-center justify-between bg-neutral-300 px-6 py-4">
      <h2 className="text-lg font-bold tracking-tight antialiased md:text-2xl">
        Authentication
      </h2>

      {userSession ? (
        <button
          onClick={handleSignOut}
          className="cursor-pointer rounded bg-neutral-900 px-3 py-2 text-sm font-bold text-white transition duration-300 hover:scale-[1.03] active:scale-95 md:px-4"
        >
          Sign Out
        </button>
      ) : (
        <NavLink to="/signin">
          <button className="cursor-pointer rounded bg-neutral-900 px-4 py-2 font-bold text-white transition duration-300 hover:scale-[1.03] active:scale-95">
            Sign In
          </button>
        </NavLink>
      )}
    </header>
  );
};
