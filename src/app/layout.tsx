"use client"

import "./globals.css"
import { usePathname } from "next/navigation"
import { ReactNode } from "react"
import Sidebar from "../components/Sidebar"

export default function RootLayout({
 children,
}:{
 children: ReactNode
}) {

 const pathname = usePathname()
 const esLogin = pathname === "/login"

 return (
  <html lang="es">
   <body>

    {esLogin ? (
      <main className="min-h-screen flex items-center justify-center">
        {children}
      </main>
    ) : (
      <div className="flex flex-col md:flex-row min-h-screen">

        {/* Sidebar */}
        <div className="w-full md:w-64">
          <Sidebar />
        </div>

        {/* Contenido */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-gray-50">
          {children}
        </main>

      </div>
    )}

   </body>
  </html>
 )
}