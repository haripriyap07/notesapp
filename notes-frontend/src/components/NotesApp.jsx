import { useState, useEffect } from "react";
import axios from "axios";

function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Fetch Notes on page load
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await axios.get("/notes");
      setNotes(res.data);
    } catch (err) {
      console.error("Error fetching notes", err);
    }
  };

  const addNote = async () => {
    if (!title || !content) return alert("Enter title and content");

    try {
      await axios.post("/notes", { title, content });
      setTitle("");
      setContent("");
      fetchNotes();
    } catch (err) {
      console.error("Error adding note", err);
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`/notes/${id}`);
      fetchNotes();
    } catch (err) {
      console.error("Error deleting note", err);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">📝 Notes App</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 mr-2"
      />
      <input
        type="text"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="border p-2 mr-2"
      />
      <button onClick={addNote} className="bg-blue-500 text-white px-3 py-2">
        Add
      </button>

      <ul className="mt-4">
        {notes.map((note) => (
          <li key={note._id} className="mb-2 border p-2 flex items-center justify-between">
            <div>
              <strong>{note.title}</strong>: {note.content}
            </div>
            <button
              onClick={() => deleteNote(note._id)}
              className="bg-red-500 text-white px-2 py-1 ml-2"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesApp;
