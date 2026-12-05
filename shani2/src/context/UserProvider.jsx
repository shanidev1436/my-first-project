import { useState } from "react";
import UserContext from "./UserContext";

function UserProvider({ children }) {

    const [user, setUser] = useState(null);

    const login = () => {
        setUser({
            name: "Shani",
            age: 24
        });
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    );
}

export default UserProvider;