import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { ProjectGrid } from '@/components/dashboard/project-grid';
import { StatsCards } from '@/components/dashboard/stats-cards';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container py-8 space-y-8">
        <StatsCards />
        <ProjectGrid />
      </main>
    </div>
  );
}