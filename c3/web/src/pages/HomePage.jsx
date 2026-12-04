import { decodeToken } from "react-jwt";

export default function HomePage(){
    //payload od tokenot: {id, name, email, role} - bez baranje do serverot!
    const user = decodeToken(localStorage.getItem("token"));

    return (
        <div className="page">
            <h1>Dobredojde, {user?.name}! </h1>
            <p>Email: {user?.email}</p>
            <p>Uloga: {user?.role}</p>
            <p>Prvata aplikacija za pocvi vo Makedonija - so AI asistent</p>
        </div>
    )
}