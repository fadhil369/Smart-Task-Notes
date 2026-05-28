"use client";

import React, { useState, useRef, useEffect } from "react";
import { MoreVertical, Copy, Edit2, Trash2, CalendarDays, ExternalLink } from "lucide-react";
import { Project } from "@/types";
import { ProgressCircle } from "./ProgressCircle";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface ProjectCardProps {
  project: Project;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onCopyText: (id: string) => void;
}

export function ProjectCard({ project, onEdit, onDelete, onDuplicate, onCopyText }: ProjectCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const totalTasks = project.sections.reduce((acc, section) => acc + section.tasks.length, 0);
  const completedTasks = project.sections.reduce(
    (acc, section) => acc + section.tasks.filter((t) => t.completed).length,
    0
  );
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(project.createdAt));

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass rounded-2xl p-5 relative flex flex-col h-full group border border-border/50 hover:border-border transition-colors shadow-sm hover:shadow-md"
    >
      <div className="flex justify-between items-start mb-4">
        <Link href={`/project/${project.id}`} className="flex-1 min-w-0 pr-4">
          <h2 className="text-xl font-bold truncate group-hover:text-accent-start transition-colors duration-300">
            {project.title}
          </h2>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1.5">
            <CalendarDays size={12} />
            <span>{formattedDate}</span>
          </div>
        </Link>
        
        <div className="relative" ref={menuRef}>
          <button
            onClick={(e) => {
              e.preventDefault();
              setShowMenu(!showMenu);
            }}
            className="p-1.5 text-muted-foreground hover:bg-muted/20 rounded-full transition-colors"
          >
            <MoreVertical size={18} />
          </button>
          
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-1 w-48 bg-card border border-border shadow-lg rounded-xl overflow-hidden z-20"
              >
                <div className="py-1 flex flex-col">
                  <button
                    onClick={() => {
                      onEdit(project.id);
                      setShowMenu(false);
                    }}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-muted/20 transition-colors w-full text-left"
                  >
                    <Edit2 size={16} className="text-muted-foreground" />
                    <span>Rename</span>
                  </button>
                  <button
                    onClick={() => {
                      onCopyText(project.id);
                      setShowMenu(false);
                    }}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-muted/20 transition-colors w-full text-left"
                  >
                    <Copy size={16} className="text-muted-foreground" />
                    <span>Copy Text</span>
                  </button>
                  <button
                    onClick={() => {
                      onDuplicate(project.id);
                      setShowMenu(false);
                    }}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-muted/20 transition-colors w-full text-left"
                  >
                    <ExternalLink size={16} className="text-muted-foreground" />
                    <span>Duplicate</span>
                  </button>
                  <div className="h-px bg-border/50 my-1 mx-2" />
                  <button
                    onClick={() => {
                      onDelete(project.id);
                      setShowMenu(false);
                    }}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-red-500/10 text-red-500 transition-colors w-full text-left"
                  >
                    <Trash2 size={16} />
                    <span>Delete</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Link href={`/project/${project.id}`} className="flex-1 flex flex-col justify-end">
        <div className="flex items-end justify-between mt-4 pt-4 border-t border-border/40">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">
              Progress
            </span>
            <span className="text-sm font-medium">
              {completedTasks} / {totalTasks} tasks
            </span>
          </div>
          <ProgressCircle percentage={progress} size={46} strokeWidth={4} />
        </div>
      </Link>
    </motion.div>
  );
}
