import Link from 'next/link';

interface Course {
    id: string;
    title: string;
}

export default function CoursesPage() {
    const courses: Course[] = [
        { id: '1', title: 'Введение в Next.js и App Router' },
        { id: '2', title: 'Динамические маршруты и params' },
        { id: '3', title: 'Стилизация и компоненты в React' },
    ];

    return (
        <div>
            <h1>Курсы</h1>
            <ul>
                {courses.map((course) => (
                    <li key={course.id}>
                        <Link href={`/courses/${course.id}`}>{course.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
