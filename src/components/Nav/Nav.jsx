import styles from "./nav.module.css";

const Nav = () => {

    let nav = [
        { id: 1, title: "Home", href: "#" },
        { id: 2, title: "Shop", href: "#" },
        { id: 3, title: "Products", href: "#" },
        { id: 4, title: "Gallery", href: "#" },
        { id: 5, title: "About", href: "#" },
        { id: 6, title: "Contact", href: "#" }
    ];

    return (
        <nav className={`navbar navbar-expand-lg ${styles.navbar}`}>
            <div className="container">

                <a className={`navbar-brand ${styles.logo}`} href="#">
                    SHOPLY
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="mainNavbar">

                    <ul className={`navbar-nav ms-auto ${styles.navList}`}>
                        {nav.map((item) => {
                            return (
                                <li className="nav-item" key={item.id}>
                                    <a
                                        className={`nav-link ${styles.navLink}`}
                                        href={item.href}
                                    >
                                        {item.title}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                </div>
            </div>
        </nav>
    );
};

export default Nav;