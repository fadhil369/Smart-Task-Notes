"use client";

import { useState } from "react";
import { useProjects } from "@/context/ProjectContext";
import { ProjectCard } from "@/components/ProjectCard";
import { FloatingButton } from "@/components/FloatingButton";
import { ProjectModal } from "@/components/ProjectModal";
import { motion } from "framer-motion";

export default function Home() {
  const { projects, addProject, updateProject, deleteProject } = useProjects();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProjectId(null);
  };

  const handleSubmitProject = (title: string) => {
    if (editingProjectId) {
      updateProject(editingProjectId, { title });
    } else {
      addProject(title);
    }
    handleCloseModal();
  };

  const handleEdit = (id: string) => {
    setEditingProjectId(id);
    setIsModalOpen(true);
  };

  const handleDuplicate = (id: string) => {
    const projectToDuplicate = projects.find((p) => p.id === id);
    if (projectToDuplicate) {
      addProject(`${projectToDuplicate.title} (Copy)`);
    }
  };

  const handleCopyText = (id: string) => {
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    
    let text = `${project.title}\n\n`;
    project.sections.forEach(section => {
      text += `[${section.title}]\n`;
      section.tasks.forEach(task => {
        text += `${task.completed ? '[x]' : '[ ]'} ${task.text}\n`;
      });
      text += '\n';
    });
    
    navigator.clipboard.writeText(text);
    alert("Project text copied to clipboard!");
  };

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-10 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl md:text-5xl font-extrabold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-accent-start to-accent-end">
          Smart Task Notes
        </h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Track your tasks, plan your projects, and stay productive.
        </p>
      </motion.div>

      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 mb-6 rounded-full bg-muted/20 flex items-center justify-center">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <line x1="10" y1="9" x2="8" y2="9"></line>
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2">No projects yet</h3>
          <p className="text-muted-foreground max-w-sm">
            Create your first project to start tracking your tasks and notes.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={handleEdit}
              onDelete={deleteProject}
              onDuplicate={handleDuplicate}
              onCopyText={handleCopyText}
            />
          ))}
        </div>
      )}

      <FloatingButton onClick={handleOpenModal} />
      <ProjectModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitProject}
        title={editingProjectId ? "Rename Project" : "New Project"}
        initialTitle={editingProjectId ? projects.find((p) => p.id === editingProjectId)?.title : ""}
      />
    </main>
  );
}

