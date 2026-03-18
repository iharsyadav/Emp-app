const AdminSidebar = () => {
  return (
    <div className="w-64 bg-zinc-800 p-6">

      <h1 className="text-2xl font-bold text-amber-400 mb-10">
        Admin Panel
      </h1>

      <nav className="flex flex-col gap-5 text-zinc-300">

        <a className="hover:text-amber-400 cursor-pointer">
          Dashboard
        </a>

        <a className="hover:text-amber-400 cursor-pointer">
          Employees
        </a>

        <a className="hover:text-amber-400 cursor-pointer">
          Assign Tasks
        </a>

        <a className="hover:text-amber-400 cursor-pointer">
          Reports
        </a>

        <a className="hover:text-red-400 cursor-pointer mt-10">
          Logout
        </a>

      </nav>

    </div>
  );
};

export default AdminSidebar;