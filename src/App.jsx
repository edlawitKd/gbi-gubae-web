import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import UpcomingEventsPage from "./pages/UpcomingEventsPage";
import SchedulePage from "./pages/SchedulePage";
import ClassPage from "./pages/ClassPage";
import GalleryPage from "./pages/GalleryPage";
import MembersPage from "./pages/MembersPage";
import FavoritePage from "./pages/FavoritePage";
import ProfilePage from "./pages/ProfilePage"

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/UpcomingEventsPage" element={<UpcomingEventsPage />} />
        <Route path="/SchedulePage" element={<SchedulePage />} />
        <Route path="/ClassPage" element={<ClassPage />} />
        <Route path="/GalleryPage" element={<GalleryPage />} />
        <Route path="/MembersPage" element={<MembersPage/>} />
        <Route path="/FavoritePage" element={<FavoritePage />} />
        <Route path="/ProfilePage" element={<ProfilePage/>} />
      </Routes>
    </Router>
  );
}
