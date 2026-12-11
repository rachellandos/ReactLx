import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Homepage() {
    const location = useLocation();
    const message = location.state?.message;
    const { logout, user } = useAuth();

    return (
        <div>
            {message && <div>{message}</div>}
            <h3 className="fw-bold mb-4">
                As minhas funcionalidades
            </h3>

            <div className="d-flex flex-wrap gap-3">

                <Link to="/login" className="btn-outline theme-accent">Login</Link>
                <Link to="/card-box" className="btn-outline theme-accent">CardBox</Link>
                <Link to="/card" className="btn-outline theme-accent">Card</Link>
                <Link to="/course-goal" className="btn-outline theme-accent">Course Goals</Link>
                <Link to="/delete" className="btn-outline theme-accent">Apagar</Link>
                <Link to="/discount" className="btn-outline theme-accent">Desconto</Link>
                <Link to="/first-component" className="btn-outline theme-accent">1º componente</Link>
                <Link to="/main-goal" className="btn-outline theme-accent">Main Goal</Link>
                <Link to="/shopping-list" className="btn-outline theme-accent">Lista Compras</Link>

                <Link to="/courses" className="btn-outline theme-accent">Cursos</Link>
                <Link to="/prendas-de-natal" className="btn-outline theme-accent">Prendas de Natal</Link>
                <Link to="/rick-and-morty" className="btn-outline theme-accent">Rick and Morty API</Link>
                <Link to="/holidays" className="btn-outline theme-accent">Holidays</Link>
                <Link to="/registo" className="btn-outline theme-accent">Registo</Link>
                {!user ? (
                    <div>
                        <Link className="btn-outline theme-accent" to="/loginPage">Login</Link> <br />
                    </div>
                ) : (
                    <div className="d-flex flex-wrap gap-3">
                        <button className="btn-outline theme-accent" onClick={logout}>Logout</button>
                        {user.role == 'student' &&
                            <div>
                                <Link className="btn-outline theme-accent" to="/content">Conteúdo</Link> <br />
                            </div>
                        }

                    </div>
                )}
            </div>
        </div >
    );
}