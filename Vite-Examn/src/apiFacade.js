import Items from "./pages/Items";

const BASE_URL = import.meta.env.VITE_API_URL + "/";

function handleHttpErrors(res){
    if (!res.ok){
        return Promise.reject({status: res.status, fullError: res.json() });
    }
    return res.json();
}

function handleNoContent(res){
    if(!res.ok){
        return Promise.reject({status: res.status, fullError: res.json()});
    }
}
function apiFacade(){
    
    const setToken = (token) => {
        localStorage.setItem("jwtToken", token);
    };

    const getToken = () => {
        return localStorage.getItem("jwtToken");
    };

    const loggedIn = () => {
        return getToken() != null;
    };

    const setUser = (user) => {
        localStorage.setItem("user", JSON.stringify(user));
    };

    const getUser = () => {
        const user = localStorage.getItem("user");
        return user ? JSON.parse(user) : null;
    };

    const logOut = () => {
        localStorage.removeItem("jwtToken");
        localStorage.removeItem("user");
    };

    const logIn = (email, password) => {
        const options = makeOptions("POST", false, { email, password });
        return fetch(BASE_URL + "auth/login", options)
        .then(handleHttpErrors)
        .then((res) => {
            setToken(res.token);
            setUser(res.user);
        });
    };

    const register = (newUser) => {
        const options = makeOptions("POST", false, newUser);
        return fetch(BASE_URL + "auth/register", options)
        .then(handleHttpErrors)
        .then((res) => {
            setToken(res.token);
            setUser(res.user);
        });
    };

    const fetchData = () => {
        const options = makeOptions("GET", true);
        return fetch(BASE_URL + "shoppinglists", options).then(handleHttpErrors);
    };

    
    //Shopping lists
    const getList = () => {
        return fetch(BASE_URL + "shoppinglists", makeOptions("GET", true))
        .then(handleHttpErrors);
    };

        // Food waste, open for everyone, no token
    const getFoodWaste = (zip) => {
        return fetch(BASE_URL + "food-waste/" + zip, makeOptions("GET", false))
        .then(handleHttpErrors);
    };

    const createList = (name) => {
        return fetch(BASE_URL + "shoppinglists", makeOptions("POST", true, {name, overallPrice: 0}))
        .then(handleHttpErrors);
    };

    const deleteList = (listId) => {
        return fetch(BASE_URL + "shoppinglists/" + listId, makeOptions("DELETE", true))
        .then(handleNoContent);
    };

    // Items in list
    const getItems = (listId) => {
        return fetch(BASE_URL + "shoppinglists/" + listId + "/items", makeOptions("GET", true))
        .then(handleHttpErrors);
    };

    const addItem = (listId, item) => {
        return fetch(BASE_URL + "shoppinglists/" + listId + "/items", makeOptions("POST", true, item))
        .then(handleHttpErrors);
    };

    const updateItem = (listId, itemId, item) => {
        return fetch(BASE_URL + "shoppinglists/" + listId + "/items/" + itemId, makeOptions("PUT", true, item))
        .then(handleHttpErrors);
    };

    const deleteItem = (listId, itemId) => {
        return fetch(BASE_URL + "shoppinglists/" + listId + "/items/" + itemId, makeOptions("DELETE", true))
        .then(handleNoContent);
    };

    const makeOptions = (method, addToken, body) => {
        const opts = {
            method: method,
            headers: {
                "Content-type": "application/json",
                Accept: "application/json",
            },
        };
        if (addToken && loggedIn()){
            opts.headers["Authorization"] = `Bearer ${getToken()}`;
        }
        if (body){
            opts.body =JSON.stringify(body);
        }
        return opts;
    };

    const getUserRoles = () => {
        const token = getToken();
        if(token != null){
            const payloadBase64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
            const decodedClaims = JSON.parse(window.atob(payloadBase64));
            return decodedClaims.roles;
        }
        return "";
    };

    const hasUserAccess = (neededRole, loggedIn) => {
        const roles = getUserRoles().split(",");
        return loggedIn && roles.includes(neededRole);
    };

    return{
        makeOptions,
        setToken,
        getToken,
        loggedIn,
        logIn,
        register,
        logOut,
        getUser,
        fetchData,
        getUserRoles,
        hasUserAccess,
        getList,
        createList,
        deleteList,
        getItems,
        addItem,
        updateItem,
        deleteItem,
        getFoodWaste,
    };

    
}
const facade = apiFacade();
export default facade;