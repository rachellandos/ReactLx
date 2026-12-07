import { Link } from "react-router-dom";

export default function Homepage() {
    return (
        <div className="container py-4">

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
                <Link to="/content" className="btn-outline theme-accent">Conteúdo</Link>
                <Link to="/courses" className="btn-outline theme-accent">Cursos</Link>
                <Link to="/prendas-de-natal" className="btn-outline theme-accent">Prendas de Natal</Link>

            </div>
        </div>
    );
}