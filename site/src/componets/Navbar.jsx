import { Link } from "react-router-dom"
function Navbar(){
    return (
        <div className="bg-[#50d71e] flex items-center justify-center text-white-500">
            <nav>
                <ul>
                    <li><Link to='/'> Accueil</Link></li>
                    <li><Link to='/apropos'> Ap</Link></li>
                    <li><Link to='/contact'> Contact</Link></li>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar