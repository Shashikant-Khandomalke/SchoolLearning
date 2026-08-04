
import { motion } from "framer-motion";
import { Users, MessageSquare, Clock, Target, Download, TrendingUp, BookOpen, User } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { mockAnalytics } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Value } from "@radix-ui/react-select";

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
          <h1 className="font-display text-4xl font-bold text-foreground">Analytics Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            System-wide usage and performance metrics
          </p>
        </div>
        <Button className="hover:scale-105 transition-transform" variant="outline" size="sm">
          <Download className="mr-1.5 h-3.5 w-3.5" /> Export Report
        </Button>
      </div>

      {/* Stat cards */}
      <div className="mb-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="stat-card transitio-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
            >
              <div className="mb-2 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 ">
                  <Icon className="h-5 w-5 text-primary" />
                </div>

                <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-600">
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold tracking-tight text-foreground">{stat.value}</div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{stat.label}</p>
              <p className="mt-2 text-sm text-muted-foreground">Compared to last week</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="glass-card p-6 transition-all duration-300 hover:shadow-xl lg:col-span-2">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-foregroud">
                <TrendingUp className="mr-2 inline h-5 w-5 text-secondary"/>
                Weekly Query Volume
              </h3>
              <p>
                AI queries received over the last 7 days
              </p>
            </div>

            <div className="flex gap-2">
              <button className="rounded-full bg-primary px-3 py-1 text-xs text-white">7D</button>
              <button className="rounded-full border border-border px-3 py-1 text-xs">30D</button>
              <button className="rounded-full border border-border px-3 py-1 text-xs">90D</button>
            </div>

          </div>

          <ResponsiveContainer width="100%" height={380}>
            <BarChart data={mockAnalytics.weeklyActivity}>
              <XAxis dataKey="day" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{fill: "rgba(59,130,246,0.08)", stroke:"#059669", strokeWidth: 1.5, }} 
                contentStyle={{ 
                  background: "white", 
                  border: "1px solid hsl(var(--border))", 
                  borderRadius: "12px",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                  fontSize: 13 }}
              />

              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#059669"/>
                  {/* <stop offset="50%" stopColor="#60A5FA"/> */}
                  <stop offset="100%" stopColor="#10B981"/>
                </linearGradient>
              </defs>

              <Bar dataKey="queries" fill="url(#barGradient)" radius={[8, 8, 0, 0]} animationDuration={1200}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5 hover:shadow-xl">

          <div className="mb-5">
            <h3 className="font-display text-lg font-semibold text-foreground">
              <User className="mr-2 inline h-5 w-5 text-primary"/>
              Users by Role
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              Distribution of registered users
            </p>
          </div>

          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={mockAnalytics.usersByRole} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="count" nameKey="role">
                {mockAnalytics.usersByRole.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <text x="50%" y="48%" textAnchor="middle" dominantBaseline="middle" className="fill-foreground text-xl font-bold">
                {mockAnalytics.usersByRole.reduce((sum, user)=> sum+user.count,0)}
              </text>

              <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground text-xs">
                Total Users
              </text>
              <Tooltip formatter={(Value) => [`&{value} Users`,"Count"]} contentStyle={{ background: "white", border: "1px solid hsl(var(--border))", borderRadius: "12px", boxShadow:"0 8px 20px rgba(0,0,0,0.08)", fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>

          <div className="mt-4 space-y-2">
            {mockAnalytics.usersByRole.map((u, i) => (
              <div key={u.role} className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{background: PIE_COLORS[i]}}/>
                  <span className="text-sm text-foreground">{u.role}</span>
                </div>

                <span className="font-semibold text-primary">
                  {u.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card mt-6 p-5">
        <h3 className="mb-4 font-display text-sm font-semibold text-foreground">
          <BookOpen className="mr-1.5 inline h-4 w-4 text-accent" />
          Topic Query Heatmap
        </h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {mockAnalytics.topTopics.map((t, i) => {
            const intensity = t.queries / 2000;
            return (
              <motion.div key={t.topic} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
                className="rounded-lg border border-border p-3 transition-all duration-300 hover: -translate-y-1 hover:shadow-xl cursor-pointer"
                style={{ background: `linear-gradient(135deg, hsl(170, 55%, ${85 - intensity * 40}%), hsl(220, 40%, ${92 - intensity * 30}%))` }}>

                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="text-sm font-semobold text-foreground">
                      {t.topic}
                    </h4>

                    <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-semobold text-orange-600">
                      🔥 Trending
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Class {t.class}
                    </span>

                    <span className="font-display text-sm font-bold text-primary">
                      {t.queries.toLocaleString()}
                    </span>
                  </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}