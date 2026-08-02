import AppLayout from "@/components/AppLayout";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, X, Save, FileText, Divide } from "lucide-react";
import { subjects, chapters, mockLectures } from "@/data/mockData";
import { title } from "process";
import { Content } from "vaul";
type Lecture = (typeof mockLectures)[number];
import { toast } from "sonner";

export default function AdminContent(){

  const [form, setForm] = useState({title: "",classId:10, subjectId:"financial", chapterId:"ch1",content:"",});  
  const currentSubjects = subjects[form.classId] || [];
  const currentChapters = chapters[form.subjectId] || [];

  const [lectures, setLectures] = useState(mockLectures);
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleEdit = (lecture: Lecture) => {
    setForm({
      title: lecture.title,
      classId: lecture.classId,
      subjectId: lecture.subjectId,
      chapterId: lecture.chapterId,
      content: lecture.content,
    });

    setEditingId(lecture.id);
  };

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this lecture ?"
    );
    if(!confirmDelete) return;

    setLectures(lectures.filter((lecture) => lecture.id !== id));

      toast.success("Lecture deleted successfull..!");


  };

  const handleSave = () => {
  if (!form.title.trim() || !form.content.trim()) {
    toast.error("Please fill all required fields.");
    return;
  }


  if (editingId !== null) {
    
    setLectures( lectures.map((lecture) =>
        lecture.id === editingId ? {  ...lecture,  title: form.title,  classId: form.classId,
              subjectId: form.subjectId,  chapterId: form.chapterId,  content: form.content,
            }
          : lecture
      )
    );

    setEditingId(null);
    toast.success("Lecture added successfull..!");

     } else {
    
    const newLecture = {
      id: Date.now(),
      title: form.title,
      classId: form.classId,
      subjectId: form.subjectId,
      chapterId: form.chapterId,
      content: form.content,
    };

    setLectures([...lectures, newLecture]);

    toast.success("Lecture added successfull..!");

   }

   setForm({
    title: "",
    classId: 10,
    subjectId: "financial",
    chapterId: "ch1",
    content: "",
  });
};

  return(
    <AppLayout role="admin">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-foreground">Content Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Add, edit or remove lectures shown to students and teachers
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5"> 
        <div className="lg:col-span-2">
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

              <div className="flex flex-wrap gap-2">
                {[9,10,11,12].map((c)=>(
                  <button key={c} onClick={()=> setForm({...form, classId: c, subjectId: subjects[c]?.[0]?.id || "", chapterId: chapters[subjects[c]?.[0]?.id || ""]?.[0]?.id || "", }) }
                    className={`rounded-full px-4 py-2 text-sm font-mediun  ${form.classId === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                    >{c}</button>
                ))}
              </div>

            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium" >Subject</label>
              <div className="flex flex-wrap gap-3">
                {currentSubjects.map((s) => (
                  <button key={s.id} onClick={() => setForm({ ...form, subjectId: s.id, chapterId: chapters[s.id]?.[0]?.id || "", })} >
                   {s.icon} {s.name}
                  </button>
                ))}
              </div>
            </div>
            

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Chapater</label>

                <select value={form.chapterId} onChange={(e) => setForm({...form, chapterId: e.target.value,})}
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
            <Button className="flex-1" onClick={handleSave}>
              <Save className="mr-1.5 h-4 w-4" />
              {editingId ? "Update Lecture" : "Add Lecture"}
            </Button>
          </div>

          </div>
        </div>

        <div className="lg:col-span-3">
            <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-foreground">
                  All Lectures ({lectures.length})
                </h3>
            </div>
            
                
            {lectures.length === 0 ? ( <p>No lectures found</p>) : (
            <div className="space-y-3">
              {lectures.map((lecture)=>(
                <div key={lecture.id} className="glass-card p-4">
                  <div className="flex items-start justify-between">

                    <div>
                      <p className="text-m font-semibold text-foreground">{lecture.title}</p>
                      <p className="mt-1 text-s text-muted-foreground">{lecture.content}</p>
                    </div>

                    <div className="flex gap-2">
                      <Button size="icon" variant="outline" onClick={() => handleEdit(lecture)}>
                        <Edit className="h-4 w-4" />
                      </Button>

                      <Button size="icon" variant="destructive" onClick={() => handleDelete(lecture.id)}>
                        <Trash2 className="h-4 w-4"/>
                      </Button>
                    </div>

                  </div>
                </div>
              ))}
              
            </div>
          )}

        </div>

      </div>

    </AppLayout>
  )
}