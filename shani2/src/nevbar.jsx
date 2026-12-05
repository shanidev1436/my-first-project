import { useContext } from "react";
import UserContext from "./context/UserContext";
function Navbar() {
const user=(UserContext);
return(
<>
<h1>{user.name}</h1>

</>

);
}
export default App;