/**
 * App.jsx
 * Root application component.
 * Sets up React Router with all application routes.
 *
 * Routes:
 *  /           → Home (User List)
 *  /users/:id  → UserDetails
 *  *           → Redirect to home (404 fallback)
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import UserDetails from "./pages/UserDetails";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Main user listing dashboard */}
        <Route path="/" element={<Home />} />

        {/* Individual user detail view */}
        <Route path="/users/:id" element={<UserDetails />} />

        {/* Catch-all: redirect any unknown route to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
