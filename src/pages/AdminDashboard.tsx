import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, MessageSquare, Clock, Target, Download, TrendingUp, BookOpen, Upload, FileText, Loader2, CheckCircle2, XCircle, Trash2 } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockAnalytics } from "@/data/mockData";
import { supabase } from "@/integrations/supabase/client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { useToast } from "@/hooks/use-toast";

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

const SUBJECTS = ["Mathematics", "Science", "English", "Social Science", "Hindi", "Physics", "Chemistry", "Biology"];

type Textbook = {
  id: string;
  title: string;
  class_number: number;
  subject: string;
  ingestion_status: string;
  total_pages: number | null;
  error_message: string | null;
  created_at: string;
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"analytics" | "ingestion">("analytics");
  const [textbooks, setTextbooks] = useState<Textbook[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [classNumber, setClassNumber] = useState("10");
  const [subject, setSubject] = useState("Mathematics");
  const [pdfUrl, setPdfUrl] = useState("");
  const [uploadMode, setUploadMode] = useState<"file" | "url">("file");
  const { toast } = useToast();

  useEffect(() => {
    fetchTextbooks();
  }, []);

  const fetchTextbooks = async () => {
    const { data, error } = await supabase
      .from("textbooks")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setTextbooks(data);
  };

  const handleIngest = async () => {
    if (!title || !subject || !classNumber) {
      toast({ title: "Missing fields", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }

    if (uploadMode === "file" && !pdfFile) {
      toast({ title: "No file", description: "Please select a PDF file.", variant: "destructive" });
      return;
    }
    if (uploadMode === "url" && !pdfUrl) {
      toast({ title: "No URL", description: "Please enter a PDF URL.", variant: "destructive" });
      return;
    }

    setUploading(true);

    try {
      // Create textbook record
      const { data: textbook, error: tbErr } = await supabase
        .from("textbooks")
        .insert({
          title,
          class_number: parseInt(classNumber),
          subject,
          source_url: uploadMode === "url" ? pdfUrl : undefined,
          ingestion_status: "pending",
        })
        .select()
        .single();

      if (tbErr || !textbook) throw new Error(tbErr?.message || "Failed to create textbook record");

      let finalPdfUrl = pdfUrl;

      // Upload file to storage if file mode
      if (uploadMode === "file" && pdfFile) {
        const filePath = `${textbook.id}/${pdfFile.name}`;
        const { error: upErr } = await supabase.storage
          .from("textbooks")
          .upload(filePath, pdfFile);
        if (upErr) throw new Error(`Upload failed: ${upErr.message}`);

        const { data: urlData } = supabase.storage
          .from("textbooks")
          .getPublicUrl(filePath);
        finalPdfUrl = urlData.publicUrl;
      }

      // Invoke edge function
      const { error: fnErr } = await supabase.functions.invoke("ingest-pdf", {
        body: {
          textbookId: textbook.id,
          pdfUrl: finalPdfUrl,
          title,
          classNumber: parseInt(classNumber),
          subject,
        },
      });

      if (fnErr) throw new Error(fnErr.message);

      toast({ title: "Ingestion started!", description: `"${title}" is being processed.` });
      setPdfFile(null);
      setPdfUrl("");
      setTitle("");
      fetchTextbooks();
    } catch (err: any) {
      toast({ title: "Ingestion failed", description: err.message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    await supabase.from("content_chunks").delete().eq("textbook_id", id);
    await supabase.from("chapters").delete().eq("textbook_id", id);
    await supabase.from("textbooks").delete().eq("id", id);
    fetchTextbooks();
    toast({ title: "Deleted", description: "Textbook and its content removed." });
  };

  const statusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "processing": return <Loader2 className="h-4 w-4 animate-spin text-secondary" />;
      case "failed": return <XCircle className="h-4 w-4 text-destructive" />;
      default: return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <AppLayout role="admin">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage content ingestion and view analytics
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={activeTab === "analytics" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("analytics")}
          >
            <TrendingUp className="mr-1.5 h-3.5 w-3.5" /> Analytics
          </Button>
          <Button
            variant={activeTab === "ingestion" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("ingestion")}
          >
            <Upload className="mr-1.5 h-3.5 w-3.5" /> Ingestion
          </Button>
        </div>
      </div>

      {activeTab === "analytics" && (
        <>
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
            <div className="glass-card p-5 lg:col-span-2">
              <h3 className="mb-4 font-display text-sm font-semibold text-foreground">
                <TrendingUp className="mr-1.5 inline h-4 w-4 text-secondary" />
                Weekly Query Volume
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={mockAnalytics.weeklyActivity}>
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 12 }} />
                  <Bar dataKey="queries" fill="hsl(170, 55%, 40%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card p-5">
              <h3 className="mb-4 font-display text-sm font-semibold text-foreground">
                <Users className="mr-1.5 inline h-4 w-4 text-primary" />
                Users by Role
              </h3>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={mockAnalytics.usersByRole} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="count" nameKey="role">
                    {mockAnalytics.usersByRole.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 12 }} />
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
                    className="rounded-lg border border-border p-3 transition-all hover:shadow-md"
                    style={{ background: `linear-gradient(135deg, hsl(170, 55%, ${85 - intensity * 40}%), hsl(220, 40%, ${92 - intensity * 30}%))` }}>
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
        </>
      )}

      {activeTab === "ingestion" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Upload form */}
          <div className="glass-card mb-6 p-5">
            <h3 className="mb-4 font-display text-base font-semibold text-foreground">
              <Upload className="mr-1.5 inline h-4 w-4 text-secondary" />
              Ingest NCERT Textbook
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Title</label>
                <Input placeholder="e.g. Mathematics Class 10" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Class</label>
                  <Select value={classNumber} onValueChange={setClassNumber}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 12 }, (_, i) => (
                        <SelectItem key={i + 1} value={String(i + 1)}>Class {i + 1}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Subject</label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {SUBJECTS.map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex gap-2">
                <Button variant={uploadMode === "file" ? "default" : "outline"} size="sm" onClick={() => setUploadMode("file")}>
                  <FileText className="mr-1 h-3.5 w-3.5" /> Upload PDF
                </Button>
                <Button variant={uploadMode === "url" ? "default" : "outline"} size="sm" onClick={() => setUploadMode("url")}>
                  🔗 From URL
                </Button>
              </div>

              {uploadMode === "file" ? (
                <div className="flex items-center gap-3">
                  <Input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                    className="flex-1"
                  />
                  {pdfFile && <span className="text-xs text-muted-foreground">{(pdfFile.size / 1024 / 1024).toFixed(1)} MB</span>}
                </div>
              ) : (
                <Input
                  placeholder="https://ncert.nic.in/textbook/pdf/..."
                  value={pdfUrl}
                  onChange={(e) => setPdfUrl(e.target.value)}
                />
              )}
            </div>

            <Button className="mt-4" onClick={handleIngest} disabled={uploading}>
              {uploading ? (
                <><Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> Processing...</>
              ) : (
                <><Upload className="mr-1.5 h-4 w-4" /> Start Ingestion</>
              )}
            </Button>
          </div>

          {/* Textbook list */}
          <div className="glass-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-foreground">
                <BookOpen className="mr-1.5 inline h-4 w-4 text-primary" />
                Ingested Textbooks
              </h3>
              <Button variant="outline" size="sm" onClick={fetchTextbooks}>
                Refresh
              </Button>
            </div>

            {textbooks.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No textbooks ingested yet. Upload a PDF to get started.
              </p>
            ) : (
              <div className="space-y-3">
                {textbooks.map((tb) => (
                  <div key={tb.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                    {statusIcon(tb.ingestion_status)}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-foreground truncate">{tb.title}</div>
                      <div className="text-xs text-muted-foreground">
                        Class {tb.class_number} · {tb.subject}
                        {tb.total_pages && ` · ${tb.total_pages} pages`}
                        {tb.error_message && (
                          <span className="ml-2 text-destructive">Error: {tb.error_message}</span>
                        )}
                      </div>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      tb.ingestion_status === "completed" ? "bg-green-100 text-green-700" :
                      tb.ingestion_status === "processing" ? "bg-blue-100 text-blue-700" :
                      tb.ingestion_status === "failed" ? "bg-red-100 text-red-700" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      {tb.ingestion_status}
                    </span>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(tb.id)}>
                      <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AppLayout>
  );
}
