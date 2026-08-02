import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Users, LayoutDashboard, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const roles = [
  // {
  //   id: "student" as const,
  //   label: "Student",
  //   description: "Explore topics, get explanations, and learn at your pace",
  //   icon: GraduationCap,
  //   path: "/student",
  // },
  {
    id: "teacher" as const,
    label: "Teacher",
    description: "Generate quizzes, discussion prompts, and assessments",
    icon: Users,
    path: "/teacher",
  },
  {
    id: "admin" as const,
    label: "Admin",
    description: "View analytics, manage users, and monitor usage",
    icon: LayoutDashboard,
    path: "/admin",
  },
];

export default function Login() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    const role = roles.find((r) => r.id === selectedRole);
    if (role) navigate(role.path);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
      {/* Background */}
      <div className="hero-gradient absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(170,55%,40%,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(38,90%,55%,0.08),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary shadow-lg">
            <BookOpen className="h-7 w-7 text-secondary-foreground" />
          </div>
          <h1 className="font-display text-3xl font-bold text-primary-foreground">
            Har School GPT
          </h1>
          <p className="mt-2 text-center text-sm text-primary-foreground/60">
            Learn Unlimited — Your AI-powered NCERT companion
          </p>
        </div>

        {/* Card */}
        <div className="glass-card p-6">
          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
            <Input
              type="email"
              placeholder="you@school.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-medium text-foreground">Password</label>
            <Input type="password" placeholder="••••••••" />
          </div>

          {/* Role Selection */}
          <label className="mb-2 block text-sm font-medium text-foreground">Sign in as</label>
          <div className="mb-5 grid gap-2">
            {roles.map((role, i) => {
              const Icon = role.icon;
              const selected = selectedRole === role.id;
              return (
                <motion.button
                  key={role.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  onClick={() => setSelectedRole(role.id)}
                  className={`flex items-center gap-3 rounded-lg border p-3 text-left transition-all ${
                    selected
                      ? "border-secondary bg-secondary/10"
                      : "border-border hover:border-border hover:bg-muted/50"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      selected ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{role.label}</div>
                    <div className="text-xs text-muted-foreground">{role.description}</div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <Button
            onClick={handleLogin}
            disabled={!selectedRole}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            size="lg"
          >
            Sign In
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <p className="mt-4 text-center text-xs text-primary-foreground/40">
          Prototype · Classes 1–12 · English Medium · NCERT Aligned
        </p>
      </motion.div>
    </div>
  );
}
