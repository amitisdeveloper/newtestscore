import { AdminLayout } from './AdminLayout';
import { SuperAdminLayout } from './SuperAdminLayout';

// Placeholder layouts for other roles - using AdminLayout for now
const TeacherLayout = AdminLayout;
const StudentLayout = AdminLayout;
const ParentLayout = AdminLayout;
const InstituteOwnerLayout = AdminLayout;
const DefaultLayout = AdminLayout;

export const LayoutRegistry = {
  SUPER_ADMIN: SuperAdminLayout,
  ADMIN: AdminLayout,
  TEACHER: TeacherLayout,
  STUDENT: StudentLayout,
  PARENT: ParentLayout,
  INSTITUTE_OWNER: InstituteOwnerLayout,
  DEFAULT: DefaultLayout
};