import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] bg-gray-900 text-white p-4 flex flex-col">
      <nav>
        <Link
          href="/"
          className="block px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition-colors"
        >
          Usuarios
        </Link>
      </nav>
    </aside>
  );
}
