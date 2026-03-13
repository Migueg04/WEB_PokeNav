import './NavBar.css'
import { Link } from 'react-router-dom'

export const NavBar = () => {
    return (
        <ul>
            <Link to={"/login"}>Login</Link>
            <Link to={"/register"}>Register</Link>
            <Link to={"/pokemon"}>Pokes</Link>
        </ul>
    )
}