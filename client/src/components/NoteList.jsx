function NoteList({ notes, editNote, deleteNote }) {

    if (notes.length === 0) {
        return <p>No notes found. Add your first note!</p>;
    }

    return (
        <div className="notes-list">

            {notes.map((note) => (

                <div className="note" key={note._id}>

                    <h3>{note.title}</h3>

                    <p>{note.discription}</p>

                    <small>
                        Created: {new Date(note.createdAt).toLocaleDateString()}
                    </small>

                    <div>
                        <button onClick={() => editNote(note)}>
                            Edit
                        </button>

                        <button onClick={() => deleteNote(note._id)}>
                            Delete
                        </button>
                    </div>

                </div>

            ))}

        </div>
    );
}

export default NoteList;