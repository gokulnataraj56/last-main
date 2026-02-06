import WelcomeCard from "../components/dashboard/WelcomeCard";
import StatsCards from "../components/dashboard/StatsCards";
import Appointments from "../components/dashboard/Appointments";
import PatientVolume from "../components/dashboard/PatientVolume";
import RecentActivity from "../components/dashboard/RecentActivity";
import Notifications from "../components/dashboard/Notifications";

const Dashboard = () => (
  <>
    <WelcomeCard />
    <StatsCards />
    <Appointments />
    <PatientVolume />
    <RecentActivity />
    <Notifications />
  </>
);

export default Dashboard;