import { motion } from "framer-motion";
import { Users, MessageSquare, Clock, Target, Download, TrendingUp, BookOpen } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { mockAnalytics } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const statCards = [
  { label: "Total Queries", value: mockAnalytics.totalQueries.toLocaleString(), icon: MessageSquare, change: "+12%" },
  { label: "Active Users", value: mockAnalytics.activeUsers.toLocaleString(), icon: Users, change: "+8%" },
  { label: "Avg Response", value: mockAnalytics.avgResponseTime, icon: Clock, change: "-0.4s" },
  { label: "Ingestion Accuracy", value: mockAnalytics.ingestionAccuracy, icon: Target, change: "+0.3%" },
];

const PIE_COLORS = [
  "hsl(220, 65%, 38%)",
  "hsl(170, 55%, 40%)",
  "hsl(38, 90%, 55%)",
];

export default function AdminDashboard() {
  return (
    <AppLayout role="admin">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Analytics Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            System-wide usage and performance metrics
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="mr-1.5 h-3.5 w-3.5" /> Export Report
        </Button>
      </div>

      {/* Stat cards */}
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="stat-card"
            >
              <div className="mb-2 flex items-center justify-between">
                <Icon className="h-4 w-4 text-muted-foreground" />
                <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold text-success">
                  {stat.change}
                </span>
              </div>
              <div className="font-display text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Weekly activity chart */}
        <div className="glass-card p-5 lg:col-span-2">
          <h3 className="mb-4 font-display text-sm font-semibold text-foreground">
            <TrendingUp className="mr-1.5 inline h-4 w-4 text-secondary" />
            Weekly Query Volume
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mockAnalytics.weeklyActivity}>
              <XAxis dataKey="day" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="queries" fill="hsl(170, 55%, 40%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* User breakdown */}
        <div className="glass-card p-5">
          <h3 className="mb-4 font-display text-sm font-semibold text-foreground">
            <Users className="mr-1.5 inline h-4 w-4 text-primary" />
            Users by Role
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={mockAnalytics.usersByRole}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={75}
                dataKey="count"
                nameKey="role"
              >
                {mockAnalytics.usersByRole.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4">
            {mockAnalytics.usersByRole.map((u, i) => (
              <div key={u.role} className="flex items-center gap-1.5 text-xs">
                <div className="h-2.5 w-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
                <span className="text-muted-foreground">{u.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Topic Heatmap */}
      <div className="glass-card mt-6 p-5">
        <h3 className="mb-4 font-display text-sm font-semibold text-foreground">
          <BookOpen className="mr-1.5 inline h-4 w-4 text-accent" />
          Topic Query Heatmap
        </h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {mockAnalytics.topTopics.map((t, i) => {
            const intensity = t.queries / 2000;
            return (
              <motion.div
                key={t.topic}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="rounded-lg border border-border p-3 transition-all hover:shadow-md"
                style={{
                  background: `linear-gradient(135deg, hsl(170, 55%, ${85 - intensity * 40}%), hsl(220, 40%, ${92 - intensity * 30}%))`,
                }}
              >
                <div className="text-sm font-semibold text-foreground">{t.topic}</div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Class {t.class}</span>
                  <span className="font-display text-sm font-bold text-primary">{t.queries.toLocaleString()}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
