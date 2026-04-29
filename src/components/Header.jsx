import { Link } from "react-router-dom";

export function Header() {
    return (
        <header style={{ backgroundColor: "#333", color: "white", padding: "15px" }}>
            <h1>Mening shahrim</h1>

            <nav style={{ marginTop: "30px" }}>
                <Link to="/" style={{ color: "white", marginRight: "15px" }}>
                    Home
                </Link>

                <Link to="/about" style={{ color: "white" }}>
                    About
                </Link>
            </nav>
        </header>
    );
}
