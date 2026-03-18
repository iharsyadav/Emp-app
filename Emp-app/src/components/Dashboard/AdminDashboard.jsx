import AdminSidebar from "./admincomp/AdminSidebar";
import AdminHeader from "./admincomp/AdminHeader";
import AdminStatsCards from "./admincomp/AdminStatsCards";
import AdminEmployeeTable from "./admincomp/AdminEmployeeTable";
import AdminTaskManager from "./admincomp/AdminTaskManager";

const AdminDashboard = () => {
  return (
    <div className="flex min-h-screen bg-zinc-900 text-white">

      <AdminSidebar />

      <div className="flex-1 p-8">

        <AdminHeader />

        <AdminStatsCards />

        <AdminEmployeeTable/>

        <AdminTaskManager />

      </div>

    </div>
  );
};

export default AdminDashboard;