const AdminEmployeeTable = () => {
  return (
    <div className="bg-zinc-800 p-6 rounded-xl mb-10">

      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">
          Employees
        </h2>

        <button className="bg-amber-400 text-black px-4 py-2 rounded-lg">
          + Add Employee
        </button>
      </div>

      <table className="w-full text-left">

        <thead className="text-zinc-400 border-b border-zinc-700">
          <tr>
            <th className="py-2">Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody className="text-zinc-300">

          <tr className="border-b border-zinc-700">
            <td className="py-3">John Doe</td>
            <td>john@email.com</td>
            <td>Development</td>
            <td className="text-green-400">Active</td>
          </tr>

          <tr>
            <td className="py-3">Sarah Smith</td>
            <td>sarah@email.com</td>
            <td>HR</td>
            <td className="text-yellow-400">Pending</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
};

export default AdminEmployeeTable;