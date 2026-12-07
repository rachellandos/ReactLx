import { Link } from "react-router-dom";

export default function CourseList() {
    return <div>
        <h3>Lista de todos os cursos</h3>
        <ul>
            <li> <Link to='/course-details/sd'>Software Developer</Link></li>
            <li> <Link to='/course-details/da'>Data Analyst</Link></li>
        </ul>
    </div>
}