import { Dashboard } from '@/components/core/Dashboard';
import { Header } from '@/components/layout/Header';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary/20 via-background to-background">
      <Header />
      <Dashboard />
    </main>
  );
}
