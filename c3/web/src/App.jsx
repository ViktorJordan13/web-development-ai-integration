import { createBrowserRouter, RouterProvider } from "react-router";

import Root from "./Root";
import Login from "./pages/Login";
import HomePage from "./pages/HomePage";
import ProtectedRoute from "./components/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />, // nav + <Outlet /> (tuka se prikazuva momentalnata strana)
    children: [
      { path: "login", element: <Login /> },
      {
        // Zastiteni ruti - samo so validen token
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <HomePage/> },
          // nareden cas: chat, soils i users
        ],
      },
    ],
  },
]);

export default function App(){
  return <RouterProvider router={router} />;
}