import { useState, useEffect } from "react";

function Register({register}){
    const init = {
        username: "",
        password: "",
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        zipCode: "",
    };
    
    const [newUser, setNewUser] = useState(init);
    
    const performRegister = (evt) => {
        evt.preventDefault();
        register(newUser);
    };

    const onChange = (evt) => {
        setNewUser({
            ...newUser,
            [evt.target.id]: evt.target.value,
        });
    };

    return (
        <div>
            <h2>Opret bruger</h2>
            <form onSubmit={performRegister}>
                <input id="username" placeholder="Brugernavn" onChange={onChange} value={newUser.username} />
                <input id="password" type="password" placeholder="Password" onChange={onChange} value={newUser.password} />
                <input id="firstName" placeholder="Fornavn" onChange={onChange} value={newUser.firstName} />
                <input id="lastName" placeholder="Efternavn" onChange={onChange} value={newUser.lastName} />
                <input id="email" type="email" placeholder="Email" onChange={onChange} value={newUser.email} />
                <input id="phoneNumber" placeholder="Telefon number " onChange={onChange} value={newUser.phoneNumber} />
                <input id="zipCode" placeholder="Postnummer" maxLength={4} onChange={onChange} value={newUser.zipCode} />
                <button type="submit">Opret</button>
            </form>
        </div>
    );
}

export default Register;