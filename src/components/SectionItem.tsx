"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, GripHorizontal, Plus, Trash2 } from "lucide-react";
import { Section, Task } from "@/types";
import { ProgressCircle } from "./ProgressCircle";
import { TaskItem } from "./TaskItem";
import { useSortable, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface SectionItemProps {
  section: Section;
  projectId: string;
  isViewMode: boolean;
  onToggleCollapse: (id: string, isCollapsed: boolean) => void;
  onUpdateTitle: (id: string, title: string) => void;
  onDeleteSection: (id: string) => void;
  onAddTask: (sectionId: string) => void;
  onToggleTask: (sectionId: string, taskId: string, completed: boolean) => void;
  onUpdateTaskText: (sectionId: string, taskId: string, text: string) => void;
  onDeleteTask: (sectionId: string, taskId: string) => void;
}

export function SectionItem({
  section,
  isViewMode,
  onToggleCollapse,
  onUpdateTitle,
  onDeleteSection,
  onAddTask,
  onToggleTask,
  onUpdateTaskText,
  onDeleteTask,
}: SectionItemProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleText, setTitleText] = useState(section.title);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id, disabled: isViewMode });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const totalTasks = section.tasks.length;
  const completedTasks = section.tasks.filter((t) => t.completed).length;
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
  const isCompleted = totalTasks > 0 && progress === 100;

  const handleTitleBlur = () => {
    setIsEditingTitle(false);
    if (titleText.trim() !== section.title) {
      onUpdateTitle(section.id, titleText || "Untitled Section");
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "glass rounded-2xl overflow-hidden mb-6 transition-all duration-300",
        isDragging && "opacity-50 z-40 scale-[1.02]",
        isCompleted && "shadow-[0_0_15px_rgba(34,197,94,0.1)] border-green-500/20"
      )}
    >
      <div
        className={cn(
          "sticky top-0 z-10 flex items-center justify-between p-4 bg-background/80 backdrop-blur-xl border-b border-border/50",
          isCompleted && "bg-green-500/5"
        )}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {!isViewMode && (
            <button
              className="touch-none text-muted-foreground/50 hover:text-foreground cursor-grab active:cursor-grabbing"
              {...attributes}
              {...listeners}
            >
              <GripHorizontal size={20} />
            </button>
          )}

          <button
            onClick={() => onToggleCollapse(section.id, !section.isCollapsed)}
            className="p-1 hover:bg-muted/20 rounded-lg transition-colors"
          >
            <ChevronDown
              size={20}
              className={cn(
                "transition-transform duration-300",
                section.isCollapsed ? "-rotate-90" : "rotate-0"
              )}
            />
          </button>

          <div className="flex-1 min-w-0 font-semibold text-lg">
            {isEditingTitle && !isViewMode ? (
              <input
                // eslint-disable-next-line jsx-a11y/no-autofocus
                autoFocus
                type="text"
                value={titleText}
                onChange={(e) => setTitleText(e.target.value)}
                onBlur={handleTitleBlur}
                onKeyDown={(e) => e.key === "Enter" && handleTitleBlur()}
                className="w-full bg-transparent outline-none border-b border-accent-start py-0.5"
              />
            ) : (
              <h3
                onClick={() => {
                  if (!isViewMode) setIsEditingTitle(true);
                }}
                className={cn(
                  "truncate cursor-text py-0.5",
                  isCompleted && "text-green-600 dark:text-green-400"
                )}
              >
                {section.title}
              </h3>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <ProgressCircle percentage={progress} size={32} strokeWidth={3} />
          
          {!isViewMode && (
            <div className="flex items-center gap-2 border-l border-border/50 pl-4 ml-2">
              <button
                onClick={() => onAddTask(section.id)}
                className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/20 rounded-lg transition-all"
                title="Add Task"
              >
                <Plus size={18} />
              </button>
              <button
                onClick={() => onDeleteSection(section.id)}
                className="p-1.5 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                title="Delete Section"
              >
                <Trash2 size={18} />
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {!section.isCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="p-2 sm:p-4 bg-card/30">
              <SortableContext items={section.tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                <div className="flex flex-col gap-1">
                  {section.tasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      isViewMode={isViewMode}
                      onToggle={(taskId, completed) => onToggleTask(section.id, taskId, completed)}
                      onUpdateText={(taskId, text) => onUpdateTaskText(section.id, taskId, text)}
                      onDelete={(taskId) => onDeleteTask(section.id, taskId)}
                    />
                  ))}
                  {section.tasks.length === 0 && !isViewMode && (
                    <div className="text-center p-4 text-muted-foreground text-sm border-2 border-dashed border-border rounded-xl">
                      No tasks yet. Click + to add one.
                    </div>
                  )}
                </div>
              </SortableContext>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
