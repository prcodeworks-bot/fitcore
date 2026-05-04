"use client"

import { useState } from "react"


export default function LoginPage() {

  const [usuario,setUsuario] = useState("")
  const [password,setPassword] = useState("")

  const ingresar = () => {

    // demo login
    if(
      (usuario === "admin" && password === "1234") ||
      (usuario === "recepcion" && password === "1234")
    ){
      window.location.href="/dashboard"
      return
    }

    alert("Credenciales demo: admin / 1234")
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">
            🏋️
          </div>

          <h1 className="text-3xl font-bold">
            FitCore
          </h1>

          <p className="text-gray-500 mt-2">
            Demo acceso al sistema
          </p>
        </div>


        {/* usuarios demo */}
        <div className="bg-gray-50 rounded-xl p-4 mb-6 text-sm">
          <p className="font-medium mb-2">
            Usuarios demo:
          </p>

          <p>Admin: admin / 1234</p>
          <p>Recepción: recepcion / 1234</p>
        </div>


        {/* inputs */}
        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e)=>setUsuario(e.target.value)}
          className="w-full border rounded-xl p-3 mb-4"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="w-full border rounded-xl p-3 mb-6"
        />

        <button
          onClick={ingresar}
          className="w-full bg-black text-white rounded-xl p-3 hover:bg-gray-800 transition"
        >
          Ingresar
        </button>


        {/* footer */}
        <div className="text-center mt-6 text-xs text-gray-400">
          FitCore Demo v1
        </div>

      </div>

    </div>
  )
}