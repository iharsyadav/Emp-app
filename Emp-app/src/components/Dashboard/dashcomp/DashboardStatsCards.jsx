const DashboardStatsCards = () => {
  return (
    <div className="grid grid-cols-3 gap-6">

      <div className="bg-zinc-800 p-6 rounded-xl text-white">
        <h3 className="text-zinc-400">Total Tasks</h3>
        <p className="text-3xl font-bold text-amber-400">8</p>
      </div>

      <div className="bg-zinc-800 p-6 rounded-xl text-white">
        <h3 className="text-zinc-400">Completed</h3>
        <p className="text-3xl font-bold text-green-400">5</p>
      </div>

      <div className="bg-zinc-800 p-6 rounded-xl text-white">
        <h3 className="text-zinc-400">Pending</h3>
        <p className="text-3xl font-bold text-red-400">3</p>
      </div>

    </div>
  )
}

export default DashboardStatsCards