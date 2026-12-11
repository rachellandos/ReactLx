import { Link, Outlet } from "react-router-dom";


//elementos a expandir para todas as rotas
export default function FrontOffice() {

    return <>
        <nav className="nav">
            <Link className="nav-link" to={"/"}>Homepage</Link>
            {/* <Link className="nav-link" to="/login">Login</Link> <br /> */}
            <button className="nav-link" data-bs-toggle="menu" href="#" role="button" aria-expanded="false">Menu</button>
            <div className="menu">
                <Link to="/card-box">CardBox</Link> <br />
                <Link to="/card">Card</Link><br />
                <Link to="/course-goal">Course Goals</Link> <br />
                <Link to="/delete">Apagar</Link> <br />
                <Link to="/discount">Desconto</Link> <br />
                <Link to="/first-component">1º componente</Link> <br />
                <Link to={"/main-goal"}>Main Goal</Link><br />
                <Link to={"/shopping-list"}>Lista Compras</Link><br />
                <Link to="/content">Conteúdo</Link> <br />
                <Link to="/courses">Cursos</Link> <br />
                <Link to="/prendas-de-natal">Prendas de Natal</Link><br />
                
            </div>
            <Link className="nav-link" to="/loginPage">Login</Link>
        </nav>
        <Outlet />
        <p>Rodapé</p>
    </>
}