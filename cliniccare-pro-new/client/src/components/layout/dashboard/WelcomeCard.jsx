import { useEffect, useState } from "react";

const WelcomeCard = () => {
  const [doctorName, setDoctorName] = useState("");

  useEffect(() => {
    // later backend API
    // axios.get("/api/auth/me")

    setDoctorName("Dr. Sarah Johnson"); // dummy for now
  }, []);

  return (
    <div className="welcome-card">
      <h1>Welcome back, {doctorName}</h1>
      <p>Here’s what’s happening at your clinic today</p>
    </div>
  );
};

export default WelcomeCard;
