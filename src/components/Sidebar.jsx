"use client"

import Link from "next/link"

export default function Sidebar() {
  return (
    <aside className="w-full md:w-64 bg-black text-white p-6 md:min-h-screen">

      <h2 className="text-xl font-bold mb-2">
        FitCore
      </h2>

      <p className="text-sm text-gray-400 mb-6">
        Admin
      </p>

      <nav className="space-y-3">

        <Link
          href="/dashboard"
          className="block px-4 py-2 rounded-lg hover:bg-gray-800"
        >
          📊 Dashboard
        </Link>

        <Link
          href="/socios"
          className="block px-4 py-2 rounded-lg hover:bg-gray-800"
        >
          👥 Socios
        </Link>

        <Link
          href="/pagos"
          className="block px-4 py-2 rounded-lg hover:bg-gray-800"
        >
          💳 Pagos
        </Link>

        <div className="border-t border-gray-700 pt-4 mt-6">
          <Link
            href="/login"
            className="block px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-center"
          >
            🚪 Salir
          </Link>
        </div>

      </nav>

    </aside>
  )
}