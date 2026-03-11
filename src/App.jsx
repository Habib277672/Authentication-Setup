import React, { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./Pages/Home";
import { AppLayout } from "./Components/Layout/AppLayout";
import { SignIn } from "./Pages/SignIn";
import { SignUp } from "./Pages/SignUp";
import { ForgetPassword } from "./Pages/ForgetEmail";
import { UpdatePassword } from "./Pages/UpdatePassword";
import { supabase } from "./SupabaseClient";

const App = () => {
  const [userSession, setUserSession] = useState(null);

  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      setUserSession(data.session);
    };

    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUserSession(session);
      },
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout userSession={userSession} />,
      children: [
        {
          path: "/",
          element: <Home userSession={userSession} />,
        },
      ],
    },
    {
      path: "/signin",
      element: <SignIn />,
    },
    {
      path: "/signup",
      element: <SignUp />,
    },
    {
      path: "/forgetpassword",
      element: <ForgetPassword />,
    },
    {
      path: "/updatepassword",
      element: <UpdatePassword />,
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
