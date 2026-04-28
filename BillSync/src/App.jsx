import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import AuthModal from "./components/AuthModal";
import {useNavigate} from 'react-router-dom';

function App() {
  const navigate = useNavigate();
  const [modalType, setModalType] = useState(null);

  return (
    <>
      {/* Background */}
      <div className="bg-anim">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
        <div className="orb orb3"></div>
      </div>

      {/* Routes */}
      <Routes>
        <Route
          path="/"
          element={<Landing setModalType={setModalType} />}
        />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>

      {/* 🔥 Modal OUTSIDE */}
      {modalType && (
        <AuthModal
          type={modalType}
          onClose={() => setModalType(null)}
          onSuccess={() => {
            setModalType(null);
            navigate("/dashboard");
          }}
        />
      )}
    </>
  );
}

export default App;

