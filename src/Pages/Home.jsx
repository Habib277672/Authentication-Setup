import React from "react";

export const Home = ({ userSession }) => {
  return (
    <section className="flex h-100 items-center justify-center">
      {userSession ? (
        <h2 className="font-semibold selection:bg-neutral-200 md:text-2xl">
          Welcome To Home Page {userSession?.user?.user_metadata?.name} 👋
        </h2>
      ) : (
        <h2 className="text-2xl font-semibold selection:bg-neutral-200">
          Sign In To Acess Home Page ☺️
        </h2>
      )}
    </section>
  );
};
