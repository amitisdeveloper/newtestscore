
import { Plus, BookOpen } from "lucide-react";

export const Courses = () => {
  const courses = [
    { name: "Advanced Mathematics", code: "MATH301", teacher: "Dr. Robert Smith", students: 45, duration: "12 weeks" },
    { name: "Physics Fundamentals", code: "PHY101", teacher: "Prof. Emily Davis", students: 38, duration: "10 weeks" },
    { name: "Organic Chemistry", code: "CHEM201", teacher: "Dr. Michael Chen", students: 52, duration: "14 weeks" },
    { name: "Biology Basics", code: "BIO101", teacher: "Prof. Sarah Johnson", students: 41, duration: "8 weeks" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Courses</h1>
        <button className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors">
          <Plus className="w-5 h-5" />
          Add Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-emerald-600" />
              </div>
              <span className="text-xs font-semibold text-gray-500">{course.code}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{course.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{course.teacher}</p>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>{course.students} students</span>
              <span>{course.duration}</span>
            </div>
            <button className="w-full mt-4 bg-emerald-50 text-emerald-600 py-2 rounded-lg hover:bg-emerald-100 transition-colors">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};