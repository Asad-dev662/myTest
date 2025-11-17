import { createBrowserRouter } from "react-router-dom";
import { PATHS } from "./path";
import MainLayout from "../layouts/MainLayout";
import RomanticBirthdayWebpage from "../view/Tayyabe";

const routes = createBrowserRouter([
  {
    path: PATHS.ROOT,
    element: <MainLayout />,
    children: [
      {
        path: PATHS.TAYYABA,
        element: <RomanticBirthdayWebpage />,
      },
    ],
  },
  
]);

export default routes;
