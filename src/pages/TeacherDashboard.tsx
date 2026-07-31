import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Edit, Check, Trash2, Sparkles, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { subjects, chapters, mockQuizQuestions } from "@/data/mockData";

function getLessonContent(topic: string) {
  return {
    intro: `This section covers ${topic} — a key concept every teacher should understand before applying it in day-to-day school life.`,
    points: [
      `What ${topic} means in simple terms`,
      `Why ${topic} matters for teachers specifically`,
      `A quick way to apply ${topic} this week`,
    ],
    example: `Example: Think about how ${topic} shows up in a typical school day — small, practical steps make the biggest difference over time.`,
  };
}

export default function TeacherDashboard() {
  const [selectedClass, setSelectedClass] = useState(10);
  const [selectedSubject, setSelectedSubject] = useState<string | null>("financial");
  const [quizType, setQuizType] = useState<"mcq" | "short" | "mixed">("mixed");
  const [questionCount, setQuestionCount] = useState(5);
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [questions, setQuestions] = useState(mockQuizQuestions);
  const [activeTopicIdx, setActiveTopicIdx] = useState(0);

  const currentSubjects = subjects[selectedClass] || [];
  const currentChapters = selectedSubject ? chapters[selectedSubject] || [] : [];
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);

  const topicList = selectedChapters.flatMap((chId) => {
    const ch = currentChapters.find((c) => c.id === chId);
    return ch ? ch.topics.map((t) => ({ chapter: ch.name, topic: t })) : [];
  });
  const safeTopicIdx = topicList.length > 0 ? Math.min(activeTopicIdx, topicList.length - 1) : 0;
  const activeTopic = topicList[safeTopicIdx];

  const toggleChapter = (id: string) => {
    setSelectedChapters((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
    setActiveTopicIdx(0);
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerated(true);
      setGenerating(false);
    }, 1500);
  };

  return (
    <AppLayout role="teacher">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-foreground">Quiz Generator</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Create curriculum-aligned assessments from NCERT content
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Configuration */}
        <div className="lg:col-span-1">
          <div className="glass-card space-y-4 p-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Class</label>
              <div className="flex flex-wrap gap-1.5">
                {[9, 10, 11, 12].map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setSelectedClass(c);
                      setSelectedSubject(null);
                      setSelectedChapters([]);
                      setGenerated(false);
                    }}
                    className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
                      selectedClass === c
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Subject</label>
              <div className="space-y-1.5">
                {currentSubjects.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSelectedSubject(s.id);
                      setSelectedChapters([]);
                      setGenerated(false);
                    }}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-all ${
                      selectedSubject === s.id
                        ? "bg-secondary/10 text-secondary font-medium"
                        : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <span>{s.icon}</span>
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            {currentChapters.length > 0 && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Chapters</label>
                <div className="max-h-48 space-y-1 overflow-y-auto">
                  {currentChapters.map((ch) => (
                    <button
                      key={ch.id}
                      onClick={() => toggleChapter(ch.id)}
                      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs transition-all ${
                        selectedChapters.includes(ch.id)
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        selectedChapters.includes(ch.id) ? "border-primary bg-primary" : "border-border"
                      }`}>
                        {selectedChapters.includes(ch.id) && <Check className="h-3 w-3 text-primary-foreground" />}
                      </div>
                      {ch.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Question Type</label>
              <div className="flex gap-1.5">
                {(["mcq", "short", "mixed"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setQuizType(t)}
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-all ${
                      quizType === t
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Questions: {questionCount}
              </label>
              <input
                type="range"
                min={3}
                max={20}
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            <Button
              onClick={handleGenerate}
              disabled={generating || selectedChapters.length === 0}
              className="w-full"
            >
              <Sparkles className="mr-1.5 h-4 w-4" />
              {generating ? "Generating..." : "Generate Quiz"}
            </Button>
          </div>
        </div>

        {/* Preview */}
        <div className="lg:col-span-2">
          {!generated ? (
            topicList.length === 0 ? (
              <div className="flex h-64 items-center justify-center rounded-xl border-2 border-dashed border-border">
                <div className="text-center">
                  <FileText className="mx-auto mb-2 h-8 w-8 text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">
                    Select chapters to see learning content, then generate the quiz
                  </p>
                </div>
              </div>
            ) : (
              /* Learning Content */
              <div className="glass-card p-5">
                <div className="mb-4 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <div>
                    <h2 className="font-display text-lg font-semibold text-foreground">
                      Learning Content
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Read through each topic, then generate the quiz on the left
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  {/* Topic sidebar */}
                  <div className="shrink-0 sm:w-52">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Topics
                    </p>
                    <div className="max-h-72 space-y-1 overflow-y-auto pr-1 sm:max-h-96">
                      {topicList.map((t, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveTopicIdx(i)}
                          className={`block w-full rounded-lg px-3 py-2 text-left text-xs transition-all ${
                            safeTopicIdx === i
                              ? "bg-primary/10 font-medium text-primary"
                              : "text-muted-foreground hover:bg-muted"
                          }`}
                        >
                          {t.topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Lesson content */}
                  <div className="flex-1 border-t border-border pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                    {activeTopic && (
                      <>
                        <span className="mb-1 inline-block rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase text-muted-foreground">
                          {activeTopic.chapter}
                        </span>
                        <h3 className="mb-2 font-display text-base font-semibold text-foreground">
                          {activeTopic.topic}
                        </h3>
                        {(() => {
                          const lesson = getLessonContent(activeTopic.topic);
                          return (
                            <div className="space-y-3 text-sm">
                              <p className="text-muted-foreground">{lesson.intro}</p>
                              <div>
                                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-foreground">
                                  Key Points
                                </p>
                                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                                  {lesson.points.map((p, i) => (
                                    <li key={i}>{p}</li>
                                  ))}
                                </ul>
                              </div>
                              <div className="rounded-lg bg-accent/10 p-3 text-accent-foreground">
                                <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-accent">
                                  Example
                                </p>
                                <p className="text-muted-foreground">{lesson.example}</p>
                              </div>
                            </div>
                          );
                        })()}

                        <div className="mt-4 flex justify-between">
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={safeTopicIdx === 0}
                            onClick={() => setActiveTopicIdx((i) => Math.max(0, i - 1))}
                          >
                            <ChevronLeft className="mr-1 h-3.5 w-3.5" /> Previous Topic
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={safeTopicIdx === topicList.length - 1}
                            onClick={() =>
                              setActiveTopicIdx((i) => Math.min(topicList.length - 1, i + 1))
                            }
                          >
                            Next Topic <ChevronRight className="ml-1 h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Generated Quiz
                </h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setGenerated(false)}>
                    <BookOpen className="mr-1.5 h-3.5 w-3.5" /> Back to Learning Content
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-1.5 h-3.5 w-3.5" /> Export PDF
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-1.5 h-3.5 w-3.5" /> Export CSV
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                {questions.map((q, i) => (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass-card p-4"
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {i + 1}
                        </span>
                        <div>
                          <span className="mb-1 inline-block rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase text-muted-foreground">
                            {q.type}
                          </span>
                          <p className="text-sm font-medium text-foreground">{q.question}</p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                          <Edit className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-destructive">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>

                    {q.type === "mcq" && q.options && (
                      <div className="ml-8 grid grid-cols-2 gap-1.5">
                        {q.options.map((opt, oi) => (
                          <div
                            key={oi}
                            className={`rounded-md px-3 py-1.5 text-xs ${
                              oi === q.answer
                                ? "bg-success/10 font-medium text-success"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {String.fromCharCode(65 + oi)}. {opt}
                          </div>
                        ))}
                      </div>
                    )}

                    {q.type === "short" && typeof q.answer === "string" && (
                      <div className="ml-8 mt-1 rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground">
                        <strong>Expected:</strong> {q.answer}
                      </div>
                    )}

                    <p className="ml-8 mt-1.5 text-[10px] text-muted-foreground">{q.chapter}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}