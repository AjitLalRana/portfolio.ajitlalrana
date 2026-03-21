import { Routes, Route, useLocation } from "react-router-dom";

import Firstpage from "../pages/Firstpage";
import Landing from "../pages/Landing";
import Nav from "../components/Nav";
import Marquee from "../components/Marquee";
import Projects from "../pages/Projects";
import NotFound from "../pages/NotFound";

const MainRoutes = () => {
  const location = useLocation();

  return (
    
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <>
              <Nav />
              <Landing />
              <Marquee />
              <Firstpage />
            </>
          }
        />
        <Route
          path="/projects"
          element={
            <>
              <Nav />
              <Projects />
            </>
          }
        />

      <Route path="*" element={<NotFound />} />

      </Routes>

    
  );
};

export default MainRoutes;