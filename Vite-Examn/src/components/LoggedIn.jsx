import {useState, useEffect} from "react";
import facade from "../apiFacade"

function LoggedIn({logOut}){
    const [dataFromServer, setDataFromServer] = useState("Loading...");
    const user = facade.getUser();

    useEffect(() => {
        facade.fetchData()
        .then((lists) => setDataFromServer(`du har ${lists.length} indkøbslister.`))
        .catch(() => setDataFromServer("kunne ikke hente data"));
    }, []);

    return (
        <div>
            <h2>Hej {user?.username} - postnr. {user?.zipCode}</h2>
            <h3>{dataFromServer}</h3>
            <button onClick={logOut}>Log ud</button>
        </div>
    );
}

export default LoggedIn;