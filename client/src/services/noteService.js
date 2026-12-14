const API_URL = import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api/notes";

// GET NOTES
export const getNotes = async () => {
    const response = await fetch(API_URL);

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to fetch notes");
    }

    return result.data;
};


// CREATE NOTE
export const createNote = async (noteData) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(noteData)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to create note");
    }

    return result.data;
};


// UPDATE NOTE
export const updateNote = async (id, noteData) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(noteData)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to update note");
    }

    return result.data;
};


// DELETE NOTE
export const deleteNote = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to delete note");
    }

    return result;
};