
import DashboardHeader from "./dashcomp/DashboardHeader"
import DashboardStatsCards from "./dashcomp/DashboardStatsCards"
import DashboardTaskList from "./dashcomp/DashboardTaskList"
import DashboardSidebar from "./dashcomp/DashboardSidebar"

const EmployeDashboard = () => {
  return (
    <div className="flex min-h-screen bg-zinc-900">

      <DashboardSidebar />

      <div className="flex-1 p-8">

        <DashboardHeader/>

        <DashboardStatsCards />

        <DashboardTaskList />

      </div>

    </div>
  )
}

export default EmployeDashboard