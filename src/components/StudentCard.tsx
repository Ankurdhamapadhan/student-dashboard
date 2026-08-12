import type { Student } from "../types";

interface StudentCardProps {
    student: Student;
    onClick: () => void;
}

const StudentCard = ({
    student,
    onClick,
}: StudentCardProps) => {
    return (
        <div
            className="rounded-2xl border bg-white p-5 text-left  cursor-pointer shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            onClick={onClick}
        >
            <h2 className="mb-2 text-xl font-bold">
                {student?.name}
            </h2>
            <p className="mb-2 text-sm text-gray-600">
                {student?.email}
            </p>
            <p className="mb-2 text-sm">
                <strong>Phone:</strong> {student?.phone}
            </p>
            <p className="mb-2 text-sm">
                <strong>Website:</strong> {student?.website}
            </p>
            <p className="text-sm">
                <strong>Company:</strong> {student?.company?.name}
            </p>
        </div>
    );
}
export default StudentCard;