'use client';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* ==== Sidebar ==== */}
      <aside className="w-64 bg-amber-500 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-amber-400">
          Dashboard
        </div>

        <nav className="flex-1 p-4 space-y-3">
          <a
            href="#"
            className="block py-2 px-3 rounded-md hover:bg-amber-600 transition"
          >
            Home
          </a>
          <a
            href="#"
            className="block py-2 px-3 rounded-md hover:bg-amber-600 transition"
          >
            Users
          </a>
          <a
            href="#"
            className="block py-2 px-3 rounded-md hover:bg-amber-600 transition"
          >
            Reports
          </a>
          <a
            href="#"
            className="block py-2 px-3 rounded-md hover:bg-amber-600 transition"
          >
            Settings
          </a>
        </nav>
         <div className="text-center bg-red-500 p-2 font-bold text-black hover:bg-red-600 cursor-pointer">Logout </div> 
        <div className="p-4 border-t border-amber-400 text-sm text-center">
          © 2025 Dashboard
        </div>
      </aside>

      {/* ==== Main Section ==== */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-700">
            Dashboard Header
          </h1>
           <input type="text" className="border border-gray-700 rounded-md p-2 px-2 text-black" placeholder="Search..." />
          <button className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md">
            + Create
          </button>
        </header>

        {/* Main Content */}
       <main className="grow w-full  ">{children}</main>

        {/* Footer */}
        <footer className="bg-white border-t text-center p-4 text-gray-600">
         
        </footer>
      </div>
    </div>
  );
}
