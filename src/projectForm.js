import React, { useState, useEffect } from 'react';

export default function ProjectForm() {
  const [input, setInput] = useState("");
  const [subjects, setSubjects] = useState([]);

  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [priority, setPriority] = useState("Medium");

  useEffect(() => {
    const savedSubjects = JSON.parse(localStorage.getItem("subjects"));
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));

    if (savedSubjects) setSubjects(savedSubjects);
    if (savedTasks) setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addSubject = () => {
    if (input.trim() === "") return;
    if (subjects.length >= 6) {
      alert("Maximum 6 subjects allowed");
      return;
    }
    setSubjects((prev) => [...prev, input]);
    setInput("");
  };

  const addTask = () => {
    if (task.trim() === "") return;
    if (!date) return alert("Select deadline");
    if (!selectedSubject) return alert("Select subject");
    if (new Date(date) < new Date()) return alert("Past date not allowed");

    const newTask = {
      text: task,
      deadline: date,
      subject: selectedSubject,
      priority,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setDate("");
  };

  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const sortedTasks = [...tasks].sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  return (
    <div className="p-4" >
      <div className="ok">
      <h1 className='text-center text-2xl font-bold mb-3'>Study Planner</h1>
      </div>

      <div className="mb-6">
        <h3>Add Subjects</h3>
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter subject"
            className="border p-2"
          />
          <button onClick={addSubject} className="bg-blue text-white px-3" >Add</button>
        </div>

        <ul>
          {subjects.map((s, i) => (
            <li key={i} className="flex justify-between w-60 mt-2">
              {s}
              <button onClick={() => setSubjects(subjects.filter((_, idx) => idx !== i))}>❌</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <h3>Add Task</h3>
        <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="Task" className="border p-2 block mb-2" />

        <select onChange={(e) => setSelectedSubject(e.target.value)} className="border p-2 mb-2">
          <option value="">Select Subject</option>
          {subjects.map((s, i) => (
            <option key={i}>{s}</option>
          ))}
        </select>

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border p-2 block mb-2" />

        <select onChange={(e) => setPriority(e.target.value)} className="border p-2 mb-2">
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button onClick={addTask} className="bg-green-500 text-white px-4">Add Task</button>
      </div>

      <h4 className="mb-2">
        Progress: {tasks.filter(t => t.completed).length} / {tasks.length}
      </h4>
      <ul>
        {sortedTasks.map((t, i) => (
          <li
            key={i}
            className={`border p-2 mb-2 flex justify-between
            ${t.completed ? 'bg-green-200' : ''}
            ${new Date(t.deadline) < new Date() ? 'bg-red-200' : ''}`}
          >
            <div onClick={() => toggleComplete(i)} style={{ cursor: 'pointer' }}>
              <strong>{t.text}</strong> ({t.subject}) | 📅 {t.deadline} | 🔥 {t.priority}
            </div>

            <button onClick={() => setTasks(tasks.filter((_, idx) => idx !== i))}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}