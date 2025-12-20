import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { RoleLayout } from "./layouts/RoleLayout";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Analytics } from "./pages/Analytics";
import { Students } from "./pages/Students";
import { Teachers } from "./pages/Teachers";
import { Exams } from "./pages/Exams";
import { Results } from "./pages/Results";
import { Courses } from "./pages/Courses";
import { Attendance } from "./pages/Attendance";
import { Schedule } from "./pages/Schedule";
import { Settings } from "./pages/Settings";
import { IllustrationPanel } from "./sections/IllustrationPanel";
import StudentProfile from "./student/Profile";
import { Dashboard as StudentDashboard } from "./student/Dashboard";
import { ChangePassword as StudentChangePassword } from "./student/ChangePassword";
import { ExamResult as StudentExamResult } from "./student/ExamResult";
import { FreeCompleteExam as StudentFreeCompleteExam } from "./student/FreeCompleteExam";
import { FreeSectionTest as StudentFreeSectionTest } from "./student/FreeSectionTest";
import { FreeTopicTest as StudentFreeTopicTest } from "./student/FreeTopicTest";
import { PurchasedPackages as StudentPurchasedPackages } from "./student/PurchasedPackages";
import { ScheduledExams as StudentScheduledExams } from "./student/ScheduledExams";
import { TestInProgress as StudentTestInProgress } from "./student/TestInProgress";
import { Transactions as StudentTransactions } from "./student/Transactions";
import { Dashboard as TeacherDashboard } from "./teacher/Dashboard";
import TeacherProfile from "./teacher/Profile";
import { ChangePassword as TeacherChangePassword } from "./teacher/ChangePassword";
import { ExamResults as TeacherExamResults } from "./teacher/ExamResults";
import { ScheduledTests as TeacherScheduledTests } from "./teacher/ScheduledTests";
import { Transactions as TeacherTransactions } from "./teacher/Transactions";
import { ViewAll as TeacherManageStudents } from "./teacher/ManageStudents/ViewAll";
import { ViewAll as TeacherManageExams } from "./teacher/ManageExams/ViewAll";
import { ViewAll as TeacherManageSections } from "./teacher/ManageSectionTopic/ViewAll";
import { Dashboard as SuperAdminDashboard } from "./super-admin/Dashboard";
import { Users as SuperAdminUsers } from "./super-admin/Users";
import { SystemConfig as SuperAdminSystemConfig } from "./super-admin/SystemConfig";
import { AuditLog as SuperAdminAuditLog } from "./super-admin/AuditLog";
import { Security as SuperAdminSecurity } from "./super-admin/Security";
import { Analytics as SuperAdminAnalytics } from "./super-admin/Analytics";
import { ChangePassword as SuperAdminChangePassword } from "./super-admin/ChangePassword";
import { Dashboard as AdminDashboard } from "./admin/Dashboard";
import { ChangePassword as AdminChangePassword } from "./admin/ChangePassword";
import { SystemConfig as AdminSystemConfig } from "./admin/SystemConfig";
import { Dashboard as ParentDashboard } from "./parent/Dashboard";
import ParentChildren from "./parent/Children";
import ParentProgress from "./parent/Progress";
import ParentReports from "./parent/Reports";
import ParentNotifications from "./parent/Notifications";
import ParentChangePassword from "./parent/ChangePassword";
import { Dashboard as GuestDashboard } from "./guest/Dashboard";
import { Courses as GuestCourses } from "./guest/Courses";
import { FreeTests as GuestFreeTests } from "./guest/FreeTests";
import { ForgotPassword } from "./pages/ForgotPassword";
import { authService } from "./services/auth";

const AdminRoutes = () => (
  <Routes>
    <Route path="dashboard" element={<AdminDashboard />} />
    <Route path="analytics" element={<Analytics />} />
    <Route path="students" element={<Students />} />
    <Route path="exams" element={<Exams />} />
    <Route path="courses" element={<Courses />} />
    <Route path="results" element={<Results />} />
    <Route path="attendance" element={<Attendance />} />
    <Route path="schedule" element={<Schedule />} />
    <Route path="system-config" element={<AdminSystemConfig />} />
    <Route path="settings" element={<Settings />} />
    <Route path="change-password" element={<AdminChangePassword />} />
  </Routes>
);

const SuperAdminRoutes = () => (
  <Routes>
    <Route path="dashboard" element={<SuperAdminDashboard />} />
    <Route path="users" element={<SuperAdminUsers />} />
    <Route path="system-config" element={<SuperAdminSystemConfig />} />
    <Route path="audit-log" element={<SuperAdminAuditLog />} />
    <Route path="security" element={<SuperAdminSecurity />} />
    <Route path="analytics" element={<SuperAdminAnalytics />} />
    <Route path="change-password" element={<SuperAdminChangePassword />} />
  </Routes>
);

export const App = () => {
  useEffect(() => {
    const handleBeforeUnload = () => {
      // Attempt to logout on page unload (browser close/crash)
      // Note: This may not always execute, especially on crashes
      if (authService.isAuthenticated()) {
        // Use sendBeacon for reliable delivery during unload
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const data = JSON.stringify({ refreshToken });
          navigator.sendBeacon('/api/auth/logout', data);
        }
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
              <IllustrationPanel />
              <Login />
            </div>
          }
        />

        <Route path="/admin/*" element={<ProtectedRoute><RoleLayout><AdminRoutes /></RoleLayout></ProtectedRoute>} />
        <Route path="/super-admin/*" element={<ProtectedRoute><RoleLayout><SuperAdminRoutes /></RoleLayout></ProtectedRoute>} />

        <Route path="/student/profile" element={<ProtectedRoute><StudentProfile /></ProtectedRoute>} />
        <Route path="/student/dashboard" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
        <Route path="/student/change-password" element={<ProtectedRoute><StudentChangePassword /></ProtectedRoute>} />
        <Route path="/student/exam-result" element={<ProtectedRoute><StudentExamResult /></ProtectedRoute>} />
        <Route path="/student/complete-exam" element={<ProtectedRoute><StudentFreeCompleteExam /></ProtectedRoute>} />
        <Route path="/student/section-test" element={<ProtectedRoute><StudentFreeSectionTest /></ProtectedRoute>} />
        <Route path="/student/topic-test" element={<ProtectedRoute><StudentFreeTopicTest /></ProtectedRoute>} />
        <Route path="/student/purchased-packages" element={<ProtectedRoute><StudentPurchasedPackages /></ProtectedRoute>} />
        <Route path="/student/scheduled-exams" element={<ProtectedRoute><StudentScheduledExams /></ProtectedRoute>} />
        <Route path="/student/test-in-progress" element={<ProtectedRoute><StudentTestInProgress /></ProtectedRoute>} />
        <Route path="/student/transactions" element={<ProtectedRoute><StudentTransactions /></ProtectedRoute>} />

        <Route path="/teacher/dashboard" element={<ProtectedRoute><TeacherDashboard /></ProtectedRoute>} />
        <Route path="/teacher/profile" element={<ProtectedRoute><TeacherProfile /></ProtectedRoute>} />
        <Route path="/teacher/students/view" element={<ProtectedRoute><TeacherManageStudents /></ProtectedRoute>} />
        <Route path="/teacher/exams/view" element={<ProtectedRoute><TeacherManageExams /></ProtectedRoute>} />
        <Route path="/teacher/sections/view" element={<ProtectedRoute><TeacherManageSections /></ProtectedRoute>} />
        <Route path="/teacher/change-password" element={<ProtectedRoute><TeacherChangePassword /></ProtectedRoute>} />
        <Route path="/teacher/exam-results" element={<ProtectedRoute><TeacherExamResults /></ProtectedRoute>} />
        <Route path="/teacher/scheduled-tests" element={<ProtectedRoute><TeacherScheduledTests /></ProtectedRoute>} />
        <Route path="/teacher/transactions" element={<ProtectedRoute><TeacherTransactions /></ProtectedRoute>} />

        <Route path="/parent/dashboard" element={<ProtectedRoute><ParentDashboard /></ProtectedRoute>} />
        <Route path="/parent/children" element={<ProtectedRoute><ParentChildren /></ProtectedRoute>} />
        <Route path="/parent/progress" element={<ProtectedRoute><ParentProgress /></ProtectedRoute>} />
        <Route path="/parent/reports" element={<ProtectedRoute><ParentReports /></ProtectedRoute>} />
        <Route path="/parent/notifications" element={<ProtectedRoute><ParentNotifications /></ProtectedRoute>} />
        <Route path="/parent/change-password" element={<ProtectedRoute><ParentChangePassword /></ProtectedRoute>} />

        <Route path="/guest/dashboard" element={<ProtectedRoute><GuestDashboard /></ProtectedRoute>} />
        <Route path="/guest/courses" element={<ProtectedRoute><GuestCourses /></ProtectedRoute>} />
        <Route path="/guest/free-tests" element={<ProtectedRoute><GuestFreeTests /></ProtectedRoute>} />

        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
