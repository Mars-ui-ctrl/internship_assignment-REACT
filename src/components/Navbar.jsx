import menu_icon from '../assets/img/menu_icon.svg';
const Navbar = () => {
    return (
        <div>
            <nav className="navbar">
                <div className="logo">Elementum</div>

                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#studio">Studio</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><a href="#faqs">FAQ's</a></li>
                </ul>

                <div className="menu-icon">
                    <img src={menu_icon} alt="menu-icon" />
                </div>
            </nav>
        </div>
    )
}

export default Navbar
