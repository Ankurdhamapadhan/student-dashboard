import { useEffect, useState, useMemo } from "react";
import type { Student } from "../types";
import { fetchStudents } from "../services/studentService";
import StudentCard from "../components/StudentCard";
import StudentSkeleton from "../components/StudentSkeleton";
import {
    Search,
    SlidersHorizontal,
    X,
    RefreshCw,
    ChevronDown
} from "lucide-react";
import StudentModal from "../components/StudentModal";

const DashboardPage = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");
    const [search, setSearch] = useState<string>("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
    const [showCompanyFilter, setShowCompanyFilter] =
        useState<boolean>(false);
    const [sortBy, setSortBy] = useState<"asc" | "desc">("asc");
    const [selectedStudent, setSelectedStudent] =
        useState<Student | null>(null);


    useEffect(() => {
        const loadStudents = async (): Promise<void> => {
            try {
                const data = await fetchStudents();
                setStudents(data);
            } catch (error) {
                console.error("Error fetching students list:", error);
                setError("Unable to load students");
            } finally {
                setLoading(false);
            }
        };
        loadStudents();
    }, []);
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 300);

        return () => {
            clearTimeout(timer);
        };
    }, [search]);

    // Unique companies
    const companies = useMemo(() => {
        return [...new Set(students.map((student) => student.company))];
    }, [students]);

    const filteredStudents = useMemo(() => {
        const searchValue = debouncedSearch.toLowerCase().trim();

        return students
            .filter((student) => {
                // Search by Name OR Email
                const matchesSearch =
                    student.name.toLowerCase().includes(searchValue) ||
                    student.email.toLowerCase().includes(searchValue);

                // Multiple company selection
                const matchesCompany =
                    selectedCompanies.length === 0 ||
                    selectedCompanies.includes(student.company.name);

                return matchesSearch && matchesCompany;
            })
            .sort((a, b) => {
                if (sortBy === "asc") {
                    return a.name.localeCompare(b.name);
                }

                return b.name.localeCompare(a.name);
            });
    }, [students, debouncedSearch, selectedCompanies, sortBy]);

    const handleCompanyChange = (company: string) => {
        setSelectedCompanies((previous) => {
            if (previous.includes(company)) {
                return previous.filter((item) => item !== company);
            }
            return [...previous, company];
        });
    };

    const clearFilters = () => {
        setSearch("");
        setSelectedCompanies([]);
        setSortBy("asc");
    };

    if (loading) {
        return (<div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-7xl">
                <h1 className="mb-8 text-3xl font-bold">
                    Students
                </h1>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map(
                        (_, index) => (
                            <StudentSkeleton
                                key={index}
                            />
                        )
                    )}
                </div>
            </div>
        </div>);
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
                <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow">
                    <div className="mb-4 text-4xl">
                        ⚠️
                    </div>
                    <h1 className="mb-2 text-xl font-bold">
                        Something went wrong
                    </h1>
                    <p className="mb-6 text-gray-500">
                        {error}
                    </p>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                    >
                        <RefreshCw size={18} />

                        Retry
                    </button>
                </div>
            </div>
        );
    }

    const hasFilters =
        search !== "" || selectedCompanies.length > 0;
    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold">
                        Students
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        {filteredStudents.length} results found
                    </p>
                </div>
                <div className="mb-8 rounded-2xl border bg-white p-4 shadow-sm">
                    <div className="flex flex-col gap-4 lg:flex-row">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search
                                size={20}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                placeholder="Search by name or email..."
                                className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-10 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <X size={18} />
                                </button>
                            )}
                        </div>
                        {/* Company Filter */}
                        <div className="relative min-w-[230px]">
                            <button
                                type="button"
                                onClick={() =>
                                    setShowCompanyFilter(
                                        (previous) => !previous
                                    )
                                }
                                className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 text-left hover:bg-gray-50"
                            >
                                <span className="flex items-center gap-2">
                                    <SlidersHorizontal
                                        size={18}
                                        className="text-gray-400"
                                    />

                                    {selectedCompanies.length === 0
                                        ? "Filter by Company"
                                        : `${selectedCompanies.length} Company Selected`}
                                </span>

                                <ChevronDown size={18} />
                            </button>

                            {/* Company Dropdown */}
                            {showCompanyFilter && (
                                <div className="absolute left-0 top-full z-20 mt-2 w-full rounded-lg border bg-white p-3 shadow-lg">
                                    <div className="mb-2 border-b pb-2 text-sm font-semibold">
                                        Select Company
                                    </div>

                                    {companies.map((company) => (
                                        <label
                                            key={company.name}
                                            className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 hover:bg-gray-50"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedCompanies.includes(
                                                    company.name
                                                )}
                                                onChange={() =>
                                                    handleCompanyChange(
                                                        company.name
                                                    )
                                                }
                                                className="h-4 w-4 rounded border-gray-300 text-indigo-600"
                                            />
                                            <span className="text-sm">
                                                {company.name}
                                            </span>
                                        </label>
                                    ))}

                                    {companies.length === 0 && (
                                        <p className="py-3 text-sm text-gray-500">
                                            No companies found
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                        {/* Sorting */}
                        <div className="min-w-[190px]">
                            <select
                                value={sortBy}
                                onChange={(e) =>
                                    setSortBy(
                                        e.target.value as
                                        | "asc"
                                        | "desc"
                                    )
                                }
                                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            >
                                <option value="asc">
                                    Name A-Z
                                </option>

                                <option value="desc">
                                    Name Z-A
                                </option>
                            </select>
                        </div>

                        {/* Clear */}
                        {hasFilters && (
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-5 py-3 font-medium text-gray-600 hover:bg-gray-50"
                            >
                                <X size={18} />
                                Clear
                            </button>
                        )}
                    </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredStudents.map((student) => (
                        <StudentCard
                            key={student.id}
                            student={student}
                            onClick={() => setSelectedStudent(student)}
                        />
                    ))}
                </div>
            </div>
            {selectedStudent && (
                <StudentModal
                    student={selectedStudent}
                    onClose={() => setSelectedStudent(null)}
                />
            )}
        </div>
    );

}
export default DashboardPage;