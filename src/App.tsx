
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProjectDetailsPage from "./components/ProjectSection/ProjectDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/projects/:id"
          element={<ProjectDetailsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
