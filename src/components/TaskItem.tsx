"use client";

import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Check, GripVertical, Trash2 } from "lucide-react";
import { Task } from "@/types";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: string, completed: boolean) => void;
  onUpdateText: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  isViewMode?: boolean;
}

export function TaskItem({ task, onToggle, onUpdateText, onDelete, isViewMode = false }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.text);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, disabled: isViewMode });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (text.trim() !== task.text) {
      onUpdateText(task.id, text);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleBlur();
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group flex items-center gap-3 py-2 px-2 rounded-xl transition-colors duration-200",
        isDragging ? "opacity-50 bg-muted/20 z-50 relative" : "hover:bg-muted/10",
      )}
    >
      {!isViewMode && (
        <button
          className="touch-none text-muted-foreground/50 hover:text-foreground transition-colors cursor-grab active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={18} />
        </button>
      )}

      <button
        onClick={() => onToggle(task.id, !task.completed)}
        className={cn(
          "flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full border-2 transition-all duration-300",
          task.completed
            ? "bg-green-500 border-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"
            : "border-muted-foreground hover:border-foreground bg-transparent"
        )}
      >
        <Check
          size={14}
          strokeWidth={3}
          className={cn(
            "text-white transition-transform duration-300",
            task.completed ? "scale-100 opacity-100" : "scale-0 opacity-0"
          )}
        />
      </button>

      <div className="flex-1 min-w-0">
        {isEditing && !isViewMode ? (
          <input
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent outline-none border-b border-border py-1 text-foreground"
          />
        ) : (
          <p
            onClick={() => {
              if (!isViewMode) setIsEditing(true);
            }}
            className={cn(
              "truncate transition-all duration-300 cursor-text py-1 select-none",
              task.completed ? "text-muted-foreground line-through" : "text-foreground"
            )}
          >
            {task.text || "Empty task"}
          </p>
        )}
      </div>

      {!isViewMode && (
        <button
          onClick={() => onDelete(task.id)}
          className="opacity-0 group-hover:opacity-100 md:flex hidden flex-shrink-0 text-muted-foreground hover:text-red-500 transition-all p-2 rounded-lg hover:bg-red-500/10"
        >
          <Trash2 size={16} />
        </button>
      )}
      
      {/* Mobile delete button - always visible but subtle when editing is on */}
      {!isViewMode && (
        <button
          onClick={() => onDelete(task.id)}
          className="md:hidden flex-shrink-0 text-muted-foreground/40 hover:text-red-500 transition-all p-2 rounded-lg"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  );
}
