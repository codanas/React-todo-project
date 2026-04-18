import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPenToSquare,
  faTrashCan,
  faSquareCheck,
} from "@fortawesome/free-regular-svg-icons";

import { useState } from "react";

import EditTaskForm from "./EditTaskForm";

function App() {
  const [task, setTask] = useState("");
  const [tasksList, setTasksList] = useState([]);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  const addTask = (e) => {
    e.preventDefault();
    if (task.trim().length === 0) {
      setError("Please enter a valid task.");
      return;
    } else {
      const newTask = {
        id: Date.now(),
        text: task,
        completed: false,
      };
      setTasksList([...tasksList, newTask]);
      setTask("");
      setError("");
    }
  };

  const deleteTask = (id) => {
    setTasksList(tasksList.filter((item) => item.id !== id));
  };

  const toggleCompleted = (id) => {
    setTasksList(
      tasksList.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const updateTask = (newText, id) => {
    const updated = tasksList.map((item) =>
      item.id === id ? { ...item, text: newText } : item,
    );
    setTasksList(updated);
    setEditingTask(null);
  };

  return (
    <>
      <div className="mt-25 mx-auto bg-gray-300 block max-w-xl p-6 border border-gray-200 rounded-lg shadow-md">
        <div>
          <h5 className="text-center mb-3 text-2xl font-bold tracking-tight text-green-400">
            My First To_Do List
          </h5>
        </div>

        <div className="">
          {editingTask ? (
            <EditTaskForm
              task={editingTask}
              updateTask={updateTask}
              cancelEdit={() => setEditingTask(null)}
            />
          ) : (
            <form
              action=""
              className="flex flex-row gap-1"
              onSubmit={(e) => {
                addTask(e);
              }}
            >
              <input
                type="text"
                name="task"
                id="task"
                placeholder="Enter a new Task"
                className="bg-gray-50 w-[calc(100%-100px)] text-center rounded-lg py-1 px-2  focus:outline-blue-400 "
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
              {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
              <button
                type="submit"
                className=" text-white w-25 bg-blue-500 rounded-xl hover:bg-blue-400 py-1 px-2 outline-none"
              >
                Add Task
              </button>
            </form>
          )}
          <ul className="mt-5 w-full bg-gray-200 rounded-lg p-3 ">
            {tasksList.length === 0 ? (
              <p className="text-center text-gray-500">No tasks added yet.</p>
            ) : (
              tasksList.map((item) => (
                <li
                  key={item.id}
                  className={`font-bold break-words whitespace-normal w-full rounded-lg p-3 text-start my-2 flex justify-between transition-all ${
                    item.completed
                      ? "text-gray-900 bg-gray-100"
                      : "text-white bg-blue-500"
                  }`}
                >
                  <span
                    className={
                      item.completed ? "line-through opacity-50 grow" : "grow"
                    }
                  >
                    {item.text}
                  </span>
                  <div className="flex gap-2">
                    {/* edit button */}
                    <button
                      className="hover:text-yellow-500 transition-colors"
                      onClick={() => setEditingTask(item)}
                    >
                      <FontAwesomeIcon icon={faPenToSquare} />
                    </button>
                    {/* delete button */}
                    <button
                      onClick={() => deleteTask(item.id)}
                      className="hover:text-red-500 transition-colors"
                    >
                      <FontAwesomeIcon icon={faTrashCan} />
                    </button>
                    {/* complete button */}
                    <button
                      onClick={() => toggleCompleted(item.id)}
                      className="hover:text-green-500 transition-colors"
                    >
                      <FontAwesomeIcon icon={faSquareCheck} />
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
