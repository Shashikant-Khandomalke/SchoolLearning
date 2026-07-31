import AppLayout from "@/components/AppLayout";
import { chapters, mockLectures, subjects } from "@/data/mockData";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, X, Save, FileText } from "lucide-react";

export default function AdminContent(){

  const [form, setForm] = useState({title: "",classId:10, subjectId:"financial", chapaterId:"ch1",content:"",});  
  const currentSubjects = subjects[form.classId] || [];
  const currentChapters = chapters[form.subjectId] || [];

  const [lectures, setLecture] = useState(mockLectures);

  return(
    <AppLayout role="admin">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-foreground">Content Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Add, edit or remove lectures shown to students and teachers
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3"> 
        <div className="lg:col-span-1">
          <div className="glass-card space-y-4 p-5">
            <h3 className="font-display text-sm font-semibold text-foreground">Add New Lecture</h3>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Title
              </label>
              <Input value={form.title} onChange={(e) => setForm({...form,title: e.target.value})} placeholder="e.g. What is AI" />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Class</label>

              <div>
                {[9,10,11,12].map((c)=>(
                  <button key={c} onClick={()=> setForm({...form, classId: c, subjectId: subjects[c]?.[0]?.id || "", chapaterId: chapters[subjects[c]?.[0]?.id || ""]?.[0]?.id || "", }) }
                    className={`rounded-full px-4 py-2 text-sm font-mediun ${form.classId === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                    >{c}</button>
                ))}
              </div>

            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium" >Subject</label>
              <div className="space-y-2">
                {currentSubjects.map((s) => (
                  <button key={s.id} onClick={() => setForm({ ...form, subjectId: s.id, chapaterId: chapters[s.id]?.[0]?.id || "", })} >
                   {s.icon} {s.name}
                  </button>
                ))}
              </div>
            </div>
            

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Chapater</label>

                <select value={form.chapaterId} onChange={(e) => setForm({...form, chapaterId: e.target.value,})}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground">
                  {currentChapters.map((ch) =>(
                    <option key={ch.id} value={ch.id}>{ch.name}</option>
                  ))}
                </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Lecture Content</label>
              <textarea value={form.content} onChange={(e) => setForm({...form, content: e.target.value,})} rows={5} placeholder="write or paste the lecture content here.." className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"/>
            </div>

          <div className="flex gap-2">
            <Button className="flex-1">
              <Save className="mr-1.5 h-4 w-4" />
              Add Lecture
            </Button>
          </div>

          </div>
        </div>

        <div className="lg:col-span-2">
            <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-foreground">
                  All Lectures ({lectures.length})
                </h3>
            </div>

            <div className="space-y-3">
              {lectures.map((lecture)=>(
                <div key={lecture.id} className="glass-card p-4">
                  <p>{lecture.title}</p>
                </div>
              ))}
              
            </div>

        </div>

      </div>

    </AppLayout>
  )
}