function NoteForm({
    title,
    setTitle,
    content,
    setContent,
    handleSubmit,
    editId,
    cancelEdit
}) {
    return (
        <form onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Enter note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Enter note content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <button type="submit">
                {editId ? "Update Note" : "Add Note"}
            </button>

            {editId && (
                <button type="button" onClick={cancelEdit}>
                    Cancel
                </button>
            )}

        </form>
    );
}

export default NoteForm;