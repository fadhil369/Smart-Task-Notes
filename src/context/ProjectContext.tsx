"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Project, Section, Task } from "@/types";

interface ProjectContextType {
  projects: Project[];
  addProject: (title: string) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addSection: (projectId: string, title: string) => void;
  updateSection: (projectId: string, sectionId: string, updates: Partial<Section>) => void;
  deleteSection: (projectId: string, sectionId: string) => void;
  addTask: (projectId: string, sectionId: string, text: string) => void;
  updateTask: (projectId: string, sectionId: string, taskId: string, updates: Partial<Task>) => void;
  deleteTask: (projectId: string, sectionId: string, taskId: string) => void;
  reorderSections: (projectId: string, newSections: Section[]) => void;
  reorderTasks: (projectId: string, sectionId: string, newTasks: Task[]) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("smart-task-notes-projects");
    if (saved) {
      try {
        setProjects(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse projects from local storage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("smart-task-notes-projects", JSON.stringify(projects));
    }
  }, [projects, isLoaded]);

  const addProject = (title: string) => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      title,
      sections: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isPinned: false,
    };
    setProjects((prev) => [newProject, ...prev]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p))
    );
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const addSection = (projectId: string, title: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          const newSection: Section = {
            id: crypto.randomUUID(),
            title,
            tasks: [],
            isCollapsed: false,
          };
          return { ...p, sections: [...p.sections, newSection], updatedAt: Date.now() };
        }
        return p;
      })
    );
  };

  const updateSection = (projectId: string, sectionId: string, updates: Partial<Section>) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          const updatedSections = p.sections.map((s) =>
            s.id === sectionId ? { ...s, ...updates } : s
          );
          return { ...p, sections: updatedSections, updatedAt: Date.now() };
        }
        return p;
      })
    );
  };

  const deleteSection = (projectId: string, sectionId: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          const updatedSections = p.sections.filter((s) => s.id !== sectionId);
          return { ...p, sections: updatedSections, updatedAt: Date.now() };
        }
        return p;
      })
    );
  };

  const addTask = (projectId: string, sectionId: string, text: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          const updatedSections = p.sections.map((s) => {
            if (s.id === sectionId) {
              const newTask: Task = {
                id: crypto.randomUUID(),
                text,
                completed: false,
              };
              return { ...s, tasks: [...s.tasks, newTask] };
            }
            return s;
          });
          return { ...p, sections: updatedSections, updatedAt: Date.now() };
        }
        return p;
      })
    );
  };

  const updateTask = (projectId: string, sectionId: string, taskId: string, updates: Partial<Task>) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          const updatedSections = p.sections.map((s) => {
            if (s.id === sectionId) {
              const updatedTasks = s.tasks.map((t) =>
                t.id === taskId ? { ...t, ...updates } : t
              );
              return { ...s, tasks: updatedTasks };
            }
            return s;
          });
          return { ...p, sections: updatedSections, updatedAt: Date.now() };
        }
        return p;
      })
    );
  };

  const deleteTask = (projectId: string, sectionId: string, taskId: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          const updatedSections = p.sections.map((s) => {
            if (s.id === sectionId) {
              const updatedTasks = s.tasks.filter((t) => t.id !== taskId);
              return { ...s, tasks: updatedTasks };
            }
            return s;
          });
          return { ...p, sections: updatedSections, updatedAt: Date.now() };
        }
        return p;
      })
    );
  };

  const reorderSections = (projectId: string, newSections: Section[]) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, sections: newSections, updatedAt: Date.now() } : p
      )
    );
  };

  const reorderTasks = (projectId: string, sectionId: string, newTasks: Task[]) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          const updatedSections = p.sections.map((s) =>
            s.id === sectionId ? { ...s, tasks: newTasks } : s
          );
          return { ...p, sections: updatedSections, updatedAt: Date.now() };
        }
        return p;
      })
    );
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        addProject,
        updateProject,
        deleteProject,
        addSection,
        updateSection,
        deleteSection,
        addTask,
        updateTask,
        deleteTask,
        reorderSections,
        reorderTasks,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error("useProjects must be used within a ProjectProvider");
  }
  return context;
};
