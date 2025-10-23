import { Dashboard } from '@/components/defense-os/dashboard';
import { MatrixBackground } from '@/components/defense-os/matrix-background';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full">
      <MatrixBackground />
      <main className="relative z-10">
        <Dashboard />
      </main>
    </div>
  );
}
