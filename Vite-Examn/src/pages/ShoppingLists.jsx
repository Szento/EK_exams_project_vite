import { useEffect, useState } from "react";
import { Link } from "react-router";
import facade from "../apiFacade";
import "./ShoppingLists.css";

function ShoppingLists(){
    const [lists, setLists] = useState(null);
    const [newName, setNewName] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        facade.getList()
        .then((data) => setLists(data))
        .catch(() => setError("Kunne ikke hente lister"));
    }, []);

    const createList = (evt) => {
        evt.preventDefault();
        if(!newName.trim()) return;

        facade.createList(newName)
        .then((created) => {
            setLists((prev) => [...(prev ?? []), created]);
            setNewName("");
            setError("");
        })
        .catch(() => setError("kunne ikke oprette liste"));
    };

    const deleteList = (listId) => {
        facade.deleteList(listId)
        .then(() => setLists((prev) => prev.filter((l) => l.id !== listId)))
        .catch(() => setError("Kunne ikke slette listen"));
    };

    return (
        <div className="list-page">
            <h1>Mine shopping lister</h1>

            <form onSubmit={createList} className="new-list-form">
                <input placeholder="Navn på listen" value={newName} onChange={(evt) => setNewName(evt.target.value)} />
                <button type="submit">Opret</button>
            </form>

            {error && <p className="auth-error">{error}</p>}
            {!lists && !error && <p>Henter lister...</p>}
            {lists && lists.length === 0 && <p>der er ingen lister.</p>}

            <ul className="lists">
                {lists?.map((list) => (
                    <li key={list.id}>
                        <Link to={`/lists/${list.id}`}>{list.name}</Link>
                        <button onClick={() => deleteList(list.id)}>Slet</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ShoppingLists;