import React from "react";

export default function TaskItem({ task, onDelete, onToggle }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.status === "completed"}
          onChange={() => onToggle(task._id)}
          className="h-5 w-5"
        />
        <div>
          <div className={`font-medium ${task.status === "completed" ? "line-through text-gray-400" : ""}`}>
            {task.title}
          </div>
          <div className="text-xs text-gray-500">{new Date(task.createdAt).toLocaleString()}</div>
        </div>
      </div>
      <button
        onClick={() => onDelete(task._id)}
        className="rounded-md border border-red-200 px-3 py-1 text-sm text-red-600 hover:bg-red-50 "
      >
        Delete
      </button>
    </div>
  );
}
