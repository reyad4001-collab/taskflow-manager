import React from "react";
import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, onDelete, onToggle }) {
  if (!tasks.length) {
    return <div className="text-gray-500">No tasks yet. Add the first one!</div>;
  }

  return (
    <div className="space-y-3">
      {tasks.map((t) => (
        <TaskItem key={t._id} task={t} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </div>
  );
}
