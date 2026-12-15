import { useEffect, useState } from "react";

import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

import {
    getNotes,
    createNote,
    updateNote,
    deleteNote
} from "./services/noteService";

import "./styles/App.css";

function App() {

    const [notes, setNotes] = useState([]);

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const [editId, setEditId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // FETCH NOTES
    const fetchNotes = async () => {
        try {
            setError("");

            const data = await getNotes();

            setNotes(data);

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };


useEffect(() => {
    const loadNotes = async () => {
        try {
            const data = await getNotes();
            setNotes(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    loadNotes();
}, []);


    // ADD OR UPDATE NOTE
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            setError("Please fill all fields");
            return;
        }

        try {
            setError("");

            const noteData = {
                title,
                discription: content
            };

            if (editId) {
                await updateNote(editId, noteData);
            } else {
                await createNote(noteData);
            }

            setTitle("");
            setContent("");
            setEditId(null);

            await fetchNotes();

        } catch (error) {
            setError(error.message);
        }
    };


    // EDIT NOTE
    const editNote = (note) => {
        setTitle(note.title);
        setContent(note.discription);
        setEditId(note._id);
    };


    // CANCEL EDIT
    const cancelEdit = () => {
        setTitle("");
        setContent("");
        setEditId(null);
    };


    // DELETE NOTE
    const handleDelete = async (id) => {
        try {
            setError("");

            await deleteNote(id);

            if (editId === id) {
                cancelEdit();
            }

            await fetchNotes();

        } catch (error) {
            setError(error.message);
        }
    };


    return (
        <div className="container">

            <h1>My Notes App</h1>

            {error && (
                <p className="error">{error}</p>
            )}

            <NoteForm
                title={title}
                setTitle={setTitle}
                content={content}
                setContent={setContent}
                handleSubmit={handleSubmit}
                editId={editId}
                cancelEdit={cancelEdit}
            />

            <h2>All Notes</h2>

            {loading ? (
                <p>Loading notes...</p>
            ) : (
                <NoteList
                    notes={notes}
                    editNote={editNote}
                    deleteNote={handleDelete}
                />
            )}

        </div>
    );
}

export default App;