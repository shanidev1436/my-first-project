import { useContext } from "react";
import UserContext from "./UserContext";

function Profile() {

    const { user, login, logout } = useContext(UserContext);

    return (
        <div>
            {user ? (
                <>
                    <h1>Welcome {user.name}</h1>
                    <h2>Age: {user.age}</h2>

                    <button onClick={logout}>
                        Logout
                    </button>
                </>
            ) : (
                <button onClick={login}>
                    Login
                </button>
            )}
        </div>
    );
}

export default Profile;