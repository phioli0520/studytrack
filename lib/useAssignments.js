// lib/useAssignments.js
"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "studytrack.assignments";

// Safely read assignments from localStorage (Bug: handle malformed JSON)
function readStorage() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error("Failed to parse assignments from localStorage:", e);
    return [];
  }
}

function writeStorage(list) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error("Failed to write assignments to localStorage:", e);
  }
}

export function useAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load once on mount
  useEffect(() => {
    setAssignments(readStorage());
    setLoaded(true);
  }, []);

  // Persist whenever assignments change (after initial load)
  useEffect(() => {
    if (loaded) writeStorage(assignments);
  }, [assignments, loaded]);

  const addAssignment = useCallback((data) => {
    const newItem = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      title: data.title.trim(),
      subject: data.subject.trim(),
      dueDate: data.dueDate,
      priority: data.priority || "Medium",
      notes: (data.notes || "").trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setAssignments((prev) => [...prev, newItem]);
    return newItem;
  }, []);

  const toggleComplete = useCallback((id) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, completed: !a.completed } : a))
    );
  }, []);

  const deleteAssignment = useCallback((id) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  }, []);

  return { assignments, loaded, addAssignment, toggleComplete, deleteAssignment };
}
