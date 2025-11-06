import { createBrowserRouter } from "react-router";
import App from "@/App";
import PrivateLayout from "@/layouts/PrivateLayout";
import Declarations from "@/pages/Declarations";
import Home from "@/pages/Home";
import Demandes from "@/pages/Demandes";
import DeclarationEdit from "@/pages/DeclarationEdit";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "private",
        element: <PrivateLayout />,
        children: [
          {
            path: "declarations",
            element: <Declarations />,
          },
          {
            path: "declarations/new",
            element: <DeclarationEdit />,
          },
          {
            path: "requests",
            element: <Demandes />,
          },
        ],
      },
    ],
  },
]);
export { router };
