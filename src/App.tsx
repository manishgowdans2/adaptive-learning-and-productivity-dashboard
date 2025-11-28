//industry practice is to use routes for navigating between different pages/components

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./features/landing/pages/Landing";
import SignupPage from "./features/auth/pages/SignupPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    </Router>
  );
}

export default App;