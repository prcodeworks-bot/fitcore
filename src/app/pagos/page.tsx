"use client"

import { useEffect, useState } from "react"

const diasPorPlan = {
  Mensual: 30,
  Trimestral: 90,
  Anual: 365,
}

export default function PagosPage() {

  const [socios, setSocios] = useState<any[]>([])
  const [pagos, setPagos] = useState<any[]>([])

  const [socioId, setSocioId] = useState("")
  const [monto, setMonto] = useState("")

  useEffect(() => {
    const dataSocios = localStorage.getItem("socios")
    const dataPagos = localStorage.getItem("pagos")

    if (dataSocios) setSocios(JSON.parse(dataSocios))
    if (dataPagos) setPagos(JSON.parse(dataPagos))
  }, [])

  useEffect(() => {
    localStorage.setItem("pagos", JSON.stringify(pagos))
  }, [pagos])

  const calcularNuevaFecha = (socio:any) => {
    const hoy = new Date()
    hoy.setHours(0,0,0,0)

    const vencimiento = socio.fechaVencimiento
      ? new Date(socio.fechaVencimiento)
      : new Date()

    vencimiento.setHours(0,0,0,0)

    const dias = diasPorPlan[socio.plan as keyof typeof diasPorPlan] || 30

    const base =
      vencimiento < hoy
        ? hoy
        : vencimiento

    const nuevaFecha = new Date(base)
    nuevaFecha.setDate(nuevaFecha.getDate() + dias)

    return nuevaFecha.toISOString()
  }

  const registrarPago = () => {
    if (!socioId || !monto) return

    const socio = socios.find(
      s => String(s.id) === String(socioId)
    )

    if (!socio) return

    const nuevaFecha = calcularNuevaFecha(socio)

    const sociosActualizados = socios.map(s =>
      String(s.id) === String(socioId)
        ? {
            ...s,
            fechaVencimiento: nuevaFecha,
            estado: "Activo"
          }
        : s
    )

    setSocios(sociosActualizados)
    localStorage.setItem(
      "socios",
      JSON.stringify(sociosActualizados)
    )

    const nuevoPago = {
      id: Date.now(),
      socioId,
      nombre: socio.nombre,
      monto,
      fecha: new Date().toISOString(),
    }

    setPagos([...pagos, nuevoPago])

    setSocioId("")
    setMonto("")
  }

  return (
    <div className="space-y-6">

      {/* TÍTULO */}
      <h1 className="text-xl sm:text-2xl font-bold">
        Registrar Pago
      </h1>

      {/* FORM */}
      <div className="bg-white p-5 rounded-2xl shadow w-full sm:max-w-md">

        <select
          value={socioId}
          onChange={(e)=>setSocioId(e.target.value)}
          className="w-full border p-2 mb-3 rounded"
        >
          <option value="">
            Seleccionar socio
          </option>

          {socios.map((s)=>(
            <option key={s.id} value={s.id}>
              {s.nombre}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Monto"
          value={monto}
          onChange={(e)=>setMonto(e.target.value)}
          className="w-full border p-2 mb-3 rounded"
        />

        <button
          onClick={registrarPago}
          className="bg-black text-white px-4 py-2 rounded-lg w-full sm:w-auto"
        >
          Registrar Pago
        </button>

      </div>

    </div>
  )
}