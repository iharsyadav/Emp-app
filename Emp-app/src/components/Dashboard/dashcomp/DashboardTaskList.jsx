const DashboardTaskList = () => {
  return (
    <div className="mt-10 bg-zinc-800 p-6 rounded-xl text-white">

      <h3 className="text-xl font-semibold mb-4">
        Today's Tasks
      </h3>

      <ul className="space-y-3 text-zinc-300">

        <li className="bg-zinc-700 p-3 rounded-lg">
          Complete UI for dashboard
        </li>

        <li className="bg-zinc-700 p-3 rounded-lg">
          Fix login authentication
        </li>

        <li className="bg-zinc-700 p-3 rounded-lg">
          Update employee profile page
        </li>

      </ul>

    </div>
  )
}

export default DashboardTaskList