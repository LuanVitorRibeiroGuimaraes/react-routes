import axios from 'axios';
import { useEffect, useState } from "react";

export default function CourseListHooks() {
    const [course, setCourse] = useState([]);

    useEffect(() => {
        axios.get("https://www.fake-api.dev/K5VEDrQBPZp/courses/")
            .then((response) => {
                setCourse([response.data]);
            })
            .catch((error) => {
                console.log("erro ao consumir a parada: ", error);

                setCourse([
                    { id: 1, name: "React Fundamentals", category: "Frontend" },
                    { id: 2, name: "Spring Boot API", category: "Backend" },
                    { id: 3, name: "Docker Essentials", category: "DevOps" },
                    { id: 4, name: "Data Structures and Algorithms", category: "Computer Science" }
                ]);
            })
    }, []);

    return (
        <div>
            <h1>CONSULTA DE CURSOS</h1>
            {course.map((course) => (
                <div>
                    <p>ID: {course.id}</p>
                    <p>Name: {course.name}</p>
                    <p>Email: {course.category}</p>
                </div>
            ))}
        </div>
    )
}