import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Zap, Users, TrendingUp } from 'lucide-react';

const stats = [
  {
    title: 'Total Projects',
    value: '12',
    change: '+2 this week',
    icon: FileText,
  },
  {
    title: 'AI Generations',
    value: '47',
    change: '+12 this month',
    icon: Zap,
  },
  {
    title: 'Team Members',
    value: '3',
    change: '+1 invited',
    icon: Users,
  },
  {
    title: 'Storage Used',
    value: '2.4 GB',
    change: '24% of quota',
    icon: TrendingUp,
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}