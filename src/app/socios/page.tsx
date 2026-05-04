"use client"

import { useState, useEffect } from "react"
import Modal from "../../components/Modal"

export default function SociosPage() {

  const [socios, setSocios] = useState<any[]>([])
  const [cargado, setCargado] = useState(false)

  const [showModal, setShowModal] = useState(false)

  const [nombre, setNombre] = useState("")
  const [dni, setDni] = useState("")
  const [telefono, setTelefono] = useState("")
  const [direccion, setDireccion] = useState("")
  const [correo, setCorreo] = useState("")
  const [plan, setPlan] = useState("Mensual")

  // 🔹 Cargar socios
  useEffect(() => {
    const data = localStorage.getItem("socios")
    if (data) setSocios(JSON.parse(data))
    setCargado(true)
  }, [])

  // 🔹 Guardar socios
  useEffect(() => {
    if (cargado) {
      localStorage.setItem("socios", JSON.stringify(socios))
    }
  }, [socios, cargado])

  // 🔥 Estado automático
  const obtenerEstado = (fechaVencimiento?: string) => {
    if (!fechaVencimiento) return "Activo"

    const hoy = new Date()
    const venc = new Date(fechaVencimiento)

    if (isNaN(venc.getTime())) return "Activo"

    return venc >= hoy ? "Activo" : "Vencido"
  }

  const eliminarSocio = (id) => {
    const confirmar = confirm("¿Seguro que querés eliminar este socio?")
    if (!confirmar) return

    const filtrados = socios.filter(s => s.id !== id)
    setSocios(filtrados)
  }


  
  const agregarSocio = () => {
    if (!nombre || !dni) return

    const hoy = new Date()

    let dias = 30
    if (plan === "Trimestral") dias = 90
    if (plan === "Anual") dias = 365

    const fechaVencimiento = new Date()
    fechaVencimiento.setDate(hoy.getDate() + dias)

    const nuevo = {
      id: Date.now(),
      nombre,
      dni,
      telefono,
      direccion,
      correo,
      plan,
      fechaVencimiento: fechaVencimiento.toISOString(),
    }

    setSocios([...socios, nuevo])

    setNombre("")
    setDni("")
    setTelefono("")
    setDireccion("")
    setCorreo("")
    setPlan("Mensual")
    setShowModal(false)
  }

  return (
    <div>

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold">Socios</h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-black text-white px-4 py-2 rounded-lg w-full sm:w-auto"
        >
          + Nuevo socio
        </button>
      </div>

      {/* TABLA */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full min-w-[600px]">

          <thead className="bg-gray-100 text-left text-sm">
            <tr>
              <th className="p-2 text-sm">Nombre</th>
              <th className="p-2 text-sm">DNI</th>
              <th className="p-2 text-sm">Teléfono</th>
              <th className="p-2 text-sm">Plan</th>
              <th className="p-2 text-sm">Vencimiento</th>
              <th className="p-2 text-sm">Estado</th>
              <th className="p-2 text-sm">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {socios.map((socio) => {

              const estado = obtenerEstado(socio.fechaVencimiento)

              return (
                <tr key={socio.id} className="border-t">
                  <td className="p-2 text-sm">{socio.nombre}</td>
                  <td className="p-2 text-sm">{socio.dni}</td>
                  <td className="p-2 text-sm">{socio.telefono}</td>
                  <td className="p-2 text-sm">{socio.plan}</td>

                  <td className="p-2 text-sm">
                    {new Date(socio.fechaVencimiento).toLocaleDateString()}
                  </td>

                  <td className="p-2 text-sm">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        estado === "Activo"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {estado}
                    </span>
                  </td>
                  <td className="p-2 text-sm">
                    <button
                      onClick={() => eliminarSocio(socio.id)}
                      className="text-red-500 hover:underline text-sm"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>

        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>

          <h2 className="text-lg font-bold mb-4">
            Nuevo Socio
          </h2>

          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full border p-2 mb-2 rounded"
          />

          <input
            type="text"
            placeholder="DNI"
            value={dni}
            onChange={(e) => setDni(e.target.value)}
            className="w-full border p-2 mb-2 rounded"
          />

          <input
            type="text"
            placeholder="Teléfono"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full border p-2 mb-2 rounded"
          />

          <input
            type="text"
            placeholder="Dirección"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            className="w-full border p-2 mb-2 rounded"
          />

          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="w-full border p-2 mb-3 rounded"
          />

          <select
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            className="w-full border p-2 mb-4 rounded"
          >
            <option>Mensual</option>
            <option>Trimestral</option>
            <option>Anual</option>
          </select>

          <button
            onClick={agregarSocio}
            className="bg-black text-white w-full p-2 rounded"
          >
            Guardar
          </button>



        </Modal>
      )}

    </div>
  )
}