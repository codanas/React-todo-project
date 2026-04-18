import { useState } from "react";

const EditTaskForm = ({ task, updateTask, cancelEdit }) => {
  const [value, setValue] = useState(task.text);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      updateTask(value, task.id);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-row gap-1 animate-pulse">
      <input
        type="text"
        className="bg-white w-[calc(100%-100px)] text-center rounded-lg py-1 px-2 border-2 border-yellow-400 focus:outline-none"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoFocus
      />
      <div className="flex gap-1">
        <button
          type="submit"
          className="text-white bg-yellow-500 rounded-xl px-2 py-1 text-sm hoveer:bg-yellow-600"
        >
          Update
        </button>
        <button
          type="button"
          className="text-white bg-gray-500 rounded-xl px-2 py-1 text-sm hover:bg-gray-600"
          onClick={cancelEdit}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditTaskForm;
