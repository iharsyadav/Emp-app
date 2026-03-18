const AdminStatsCards = () => {
  return (
    <div className="grid grid-cols-4 gap-6 mb-10">

      <div className="bg-zinc-800 p-6 rounded-xl">
        <h3 className="text-zinc-400">Total Employees</h3>
        <p className="text-3xl font-bold text-amber-400">32</p>
      </div>

      <div className="bg-zinc-800 p-6 rounded-xl">
        <h3 className="text-zinc-400">Total Tasks</h3>
        <p className="text-3xl font-bold text-blue-400">48</p>
      </div>

      <div className="bg-zinc-800 p-6 rounded-xl">
        <h3 className="text-zinc-400">Completed</h3>
        <p className="text-3xl font-bold text-green-400">30</p>
      </div>

      <div className="bg-zinc-800 p-6 rounded-xl">
        <h3 className="text-zinc-400">Pending</h3>
        <p className="text-3xl font-bold text-red-400">18</p>
      </div>

    </div>
  );
};

export default AdminStatsCards;