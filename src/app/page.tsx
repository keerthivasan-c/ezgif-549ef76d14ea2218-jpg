import Navbar from "@/components/Navbar";
import Scrollytelling from "@/components/Scrollytelling";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-bg text-brand-text">
      <Navbar />
      <Scrollytelling />
    </main>
  );
}
