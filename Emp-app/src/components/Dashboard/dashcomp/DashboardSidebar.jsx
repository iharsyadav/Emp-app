const DashboardSidebar = () => {
  return (
    <div className="w-64 bg-zinc-800 p-6 space-y-6 text-white">

      <h1 className="text-2xl font-bold text-amber-400">
        EMS Panel
      </h1>

      <nav className="flex flex-col gap-4 text-zinc-300">

        <a className="hover:text-amber-400 cursor-pointer">Dashboard</a>

        <a className="hover:text-amber-400 cursor-pointer">My Tasks</a>

        <a className="hover:text-amber-400 cursor-pointer">Attendance</a>

        <a className="hover:text-amber-400 cursor-pointer">Profile</a>

        <a className="hover:text-red-400 cursor-pointer mt-10">Logout</a>

      </nav>

    </div>
  )
}

export default DashboardSidebar