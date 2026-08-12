import type { Student } from "../types";

interface StudentModalProps {
    student: Student;
    onClose: () => void;
}

function StudentModal({
    student,
    onClose,
}: StudentModalProps) {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-auto rounded-2xl bg-white p-6">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold">
                        Student Details
                    </h2>
                    <div
                        onClick={onClose}
                        className="rounded-lg px-3 py-2 hover:bg-gray-100 cursor-pointer transition"
                    >
                        X
                    </div>
                </div>
                <div className="space-y-3">
                    <p><strong>Name:</strong> {student.name}</p>
                    <p><strong>Username:</strong> {student.username}</p>
                    <p><strong>Email:</strong> {student.email}</p>
                    <p><strong>Phone:</strong> {student.phone}</p>
                    <p><strong>Website:</strong> {student.website}</p>
                    <p><strong>Company:</strong> {student.company.name}</p>
                    <p><strong>Street:</strong> {student.address.street}</p>
                    <p><strong>Suite:</strong> {student.address.suite}</p>
                    <p><strong>City:</strong> {student.address.city}</p>
                    <p><strong>Zipcode:</strong> {student.address.zipcode}</p>
                </div>
            </div>
        </div>
    );
}

export default StudentModal;
