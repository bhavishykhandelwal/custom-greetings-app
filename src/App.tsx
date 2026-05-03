import { useAuthStore } from "./store/authStore";
import { useUserStore } from "./store/userStore";
import { useState } from "react";
import Navbar from "./components/Navbar";
import TemplateGrid from "./components/TemplateGrid";

import Login from "./components/Login";
import ProfileSetup from "./components/ProfileSetup";

export default function App() {
  const { isLoggedIn } = useAuthStore();
  const { name } = useUserStore();

  const [profileDone, setProfileDone] = useState(false);

  if (!isLoggedIn) {
    return <Login />;
  }

  if (!name && !profileDone) {
    return <ProfileSetup onDone={() => setProfileDone(true)} />;
  }

  return (
    <div className="bg-gray-100 min-h-screen">
    <Navbar />
    <div className="p-6">
      <TemplateGrid />
    </div>
  </div>
  );
}