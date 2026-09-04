import { Routes, Route } from "react-router-dom";

import AppLayout from "./layouts/AppLayout";
import SanctuaryLayout from "./layouts/SanctuaryLayout";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import Home from "./pages/Home";
import Write from "./pages/Write";
import Stories from "./pages/Stories";
import StoryDetails from "./pages/StoryDetails";
import Sanctuaries from "./pages/Sanctuaries";
import Sanctuary from "./pages/Sanctuary";
import MemoryShelf from "./pages/MemoryShelf";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route path="/about" element={<About />} />

      <Route path="/login" element={<Login />} />

      <Route path="/onboarding" element={<Onboarding />} />

      <Route element={<AppLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/write" element={<Write />} />
        <Route path="/stories" element={<Stories />} />
        <Route
          path="/stories/:id"
          element={<StoryDetails />}
        />
        <Route
          path="/sanctuaries"
          element={<Sanctuaries />}
        />
        <Route
          path="/memory"
          element={<MemoryShelf />}
        />
      </Route>

      <Route element={<SanctuaryLayout />}>
        <Route
          path="/sanctuaries/:id"
          element={<Sanctuary />}
        />
      </Route>
    </Routes>
  );
}