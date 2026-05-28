"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProjects } from "@/context/ProjectContext";
import { SectionItem } from "@/components/SectionItem";
import { ProgressCircle } from "@/components/ProgressCircle";
import { ArrowLeft, Edit3, Eye, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";

export default function ProjectView() {
  const params = useParams();
  const router = useRouter();
  const { projects, addSection, updateSection, deleteSection, addTask, updateTask, deleteTask, reorderSections } = useProjects();
  
  const projectId = params.id as string;
  const project = projects.find((p) => p.id === projectId);
  
  const [isViewMode, setIsViewMode] = useState(true);
  
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor)
  );

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-10">
        <h2 className="text-2xl font-bold">Project not found</h2>
        <button onClick={() => router.push("/")} className="mt-4 px-4 py-2 bg-muted/20 rounded-lg hover:bg-muted/30 transition-colors">Go back</button>
      </div>
    );
  }

  const totalTasks = project.sections.reduce((acc, section) => acc + section.tasks.length, 0);
  const completedTasks = project.sections.reduce(
    (acc, section) => acc + section.tasks.filter((t) => t.completed).length,
    0
  );
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = project.sections.findIndex((s) => s.id === active.id);
      const newIndex = project.sections.findIndex((s) => s.id === over.id);
      
      if (oldIndex !== -1 && newIndex !== -1) {
        const newSections = [...project.sections];
        const [removed] = newSections.splice(oldIndex, 1);
        newSections.splice(newIndex, 0, removed);
        reorderSections(projectId, newSections);
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen max-w-4xl mx-auto w-full p-4 md:p-8 pb-32">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/50 sticky top-0 bg-background/80 backdrop-blur-xl z-30 -mx-4 px-4 md:mx-0 md:px-0">
        <div className="flex items-center gap-3 min-w-0 pr-4">
          <button onClick={() => router.push("/")} className="p-2.5 bg-muted/10 hover:bg-muted/20 rounded-full transition-colors flex-shrink-0">
            <ArrowLeft size={20} />
          </button>
          <div className="min-w-0">
            <h1 className="text-xl md:text-3xl font-bold truncate">{project.title}</h1>
            <p className="text-muted-foreground text-xs md:text-sm flex items-center gap-2 mt-0.5">
              <span>{completedTasks} / {totalTasks} tasks</span>
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="hidden sm:block">
            <ProgressCircle percentage={progress} size={44} strokeWidth={4} />
          </div>
          
          <button
            onClick={() => setIsViewMode(!isViewMode)}
            className={`flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-xl transition-colors font-medium text-sm border shadow-sm ${
              isViewMode ? "bg-muted/10 hover:bg-muted/20 border-border" : "bg-accent-start/10 border-accent-start/30 text-accent-start hover:bg-accent-start/20"
            }`}
          >
            {isViewMode ? (
              <><Edit3 size={16} /><span className="hidden sm:inline">Edit Mode</span></>
            ) : (
              <><Eye size={16} /><span className="hidden sm:inline">View Mode</span></>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={project.sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
            {project.sections.map((section) => (
              <SectionItem
                key={section.id}
                projectId={projectId}
                section={section}
                isViewMode={isViewMode}
                onToggleCollapse={(sectionId, isCollapsed) => updateSection(projectId, sectionId, { isCollapsed })}
                onUpdateTitle={(sectionId, title) => updateSection(projectId, sectionId, { title })}
                onDeleteSection={(sectionId) => deleteSection(projectId, sectionId)}
                onAddTask={(sectionId) => addTask(projectId, sectionId, "")}
                onToggleTask={(sectionId, taskId, completed) => updateTask(projectId, sectionId, taskId, { completed })}
                onUpdateTaskText={(sectionId, taskId, text) => updateTask(projectId, sectionId, taskId, { text })}
                onDeleteTask={(sectionId, taskId) => deleteTask(projectId, sectionId, taskId)}
              />
            ))}
          </SortableContext>
        </DndContext>
        
        {!isViewMode && (
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => addSection(projectId, "New Section")}
            className="w-full py-5 mt-4 rounded-2xl border-2 border-dashed border-border text-muted-foreground hover:border-accent-start hover:text-accent-start hover:bg-accent-start/5 transition-colors flex items-center justify-center gap-2 font-medium"
          >
            <Plus size={20} />
            Add Section
          </motion.button>
        )}
        
        {project.sections.length === 0 && isViewMode && (
          <div className="text-center py-20">
             <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/10 flex items-center justify-center">
               <Edit3 size={24} className="text-muted-foreground" />
             </div>
            <p className="text-muted-foreground text-lg">No sections yet.</p>
            <p className="text-muted-foreground/60 text-sm mt-1">Switch to Edit Mode to start adding tasks.</p>
          </div>
        )}
      </div>
      
      {progress === 100 && totalTasks > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          className="fixed bottom-8 left-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.4)] font-bold flex items-center gap-2 z-50 pointer-events-none whitespace-nowrap"
        >
          Project Completed! 🎉
        </motion.div>
      )}
    </div>
  );
}
