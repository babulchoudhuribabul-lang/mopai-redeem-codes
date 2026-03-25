import AdminPanel from "../components/AdminPanel";
import Footer from "../components/Footer";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import RewardsSection from "../components/RewardsSection";
import TasksSection from "../components/TasksSection";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";

export default function HomePage() {
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TasksSection />
        <RewardsSection />
        {identity && isAdmin && <AdminPanel />}
      </main>
      <Footer />
    </div>
  );
}
