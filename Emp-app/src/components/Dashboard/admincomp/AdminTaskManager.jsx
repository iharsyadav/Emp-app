const AdminTaskManager = () => {
  return (
    <div className="bg-zinc-800 p-6 rounded-xl">

      <h2 className="text-xl font-semibold mb-4">
        Assign Tasks
      </h2>

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Task title"
          className="bg-zinc-700 p-2 rounded w-full"
        />

        <button className="bg-amber-400 text-black px-4 rounded">
          Assign
        </button>

      </div>

    </div>
  );
};

export default AdminTaskManager;