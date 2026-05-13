import { Routes, Route, Link } from 'react-router-dom';

import LoginPage from './components/loginpage';
import HomePage from './components/homepage';
import CourseListHooks from './components/lista-hooks';


export default function App() {
    return (
        <div>
            <nav>
                <Link to="/">Home</Link> |{" "}
                <Link to="/cursos">Cursos</Link> |{" "}
                <Link to="/login">Login</Link>
            </nav>

            <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/login' element={<LoginPage />} />
                <Route path='/cursos' element={<CourseListHooks />} />
            </Routes>
        </div>
    )
}