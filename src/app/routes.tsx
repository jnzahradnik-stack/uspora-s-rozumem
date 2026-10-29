// routes
import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import References from "./pages/References";
import Hypoteky from "./pages/services/Hypoteky";
import Energie from "./pages/services/Energie";
import Pojisteni from "./pages/services/Pojisteni";
import Dotace from "./pages/services/Dotace";
import Vorwerk from "./pages/services/Vorwerk";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "o-martinovi", Component: About },
      { path: "reference", Component: References },
      { path: "sluzby/hypoteky", Component: Hypoteky },
      { path: "sluzby/energie", Component: Energie },
      { path: "sluzby/pojisteni", Component: Pojisteni },
      { path: "sluzby/dotace", Component: Dotace },
      { path: "sluzby/vorwerk", Component: Vorwerk },
    ],
  },
]);
