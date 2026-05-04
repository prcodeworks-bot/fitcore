"use client"

import Card from "../../components/Card"
import { useEffect, useState } from "react"

export default function DashboardPage() {

 const [socios,setSocios] = useState<any[]>([])
 const [pagos,setPagos] = useState<any[]>([])

 const [activos,setActivos] = useState(0)
 const [vencidos,setVencidos] = useState(0)
 const [totalSocios,setTotalSocios] = useState(0)
 const [ingresos,setIngresos] = useState(0)
 const [pagosMes,setPagosMes] = useState(0)

  useEffect(() => {

    const cargarDatos = () => {
      const dataSocios = localStorage.getItem("socios")
      const dataPagos = localStorage.getItem("pagos")

      if (dataSocios) setSocios(JSON.parse(dataSocios))
      if (dataPagos) setPagos(JSON.parse(dataPagos))
    }

    cargarDatos()

    window.addEventListener("focus", cargarDatos)

    return () => {
      window.removeEventListener("focus", cargarDatos)
    }

  }, [])

 useEffect(()=>{

  const hoy = new Date()

  let activosCount=0
  let vencidosCount=0

  socios.forEach((s)=>{

   if(!s.fechaVencimiento){
      activosCount++
      return
   }

   const venc = new Date(s.fechaVencimiento)

   if(venc >= hoy)
      activosCount++
   else
      vencidosCount++

  })

  setActivos(activosCount)
  setVencidos(vencidosCount)
  setTotalSocios(socios.length)

  const total = pagos.reduce(
    (acc,p)=> acc + Number(p.monto || 0),
    0
  )

  setIngresos(total)

  const mesActual = hoy.getMonth()
  const anioActual = hoy.getFullYear()

  const pagosDelMes = pagos.filter((p)=>{
     const fecha = new Date(p.fecha)

     return (
       fecha.getMonth()===mesActual &&
       fecha.getFullYear()===anioActual
     )
  })

  setPagosMes(pagosDelMes.length)

 },[socios,pagos])

 return (
  <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

   <h1 className="text-2xl font-bold">
    Dashboard
   </h1>

   <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

    <Card
      title="Socios activos"
      value={activos}
      tipo="activos"
    />

    <Card
      title="Socios vencidos"
      value={vencidos}
      tipo="vencidos"
    />

    <Card
      title="Total socios"
      value={totalSocios}
      tipo="total"
    />

    <Card
      title="Ingresos"
      value={`$${ingresos}`}
      tipo="ingresos"
    />

    <Card
      title="Pagos del mes"
      value={pagosMes}
      tipo="pagos"
    />

   </div>

  </div>
 )
}