import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Form from "./page/Form";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Form />,
  },
]);

const App: React.FC = () => {
  return <div className="flex justify-center min-h-screen"><RouterProvider router={router} /></div>;
};

export default App;
