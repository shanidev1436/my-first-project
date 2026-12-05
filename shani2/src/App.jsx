import "./App.css"
import UserProvider from "./context/UserProvider";
import Profile from "./context/profile";

function App() {
    return (
        <UserProvider>
            <h1>Reality begins</h1>
            <Profile />
        </UserProvider>
    );
}

export default App;