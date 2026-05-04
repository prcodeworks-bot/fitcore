"use client"

import {
  Users,
  UserCheck,
  UserX,
  DollarSign,
  CreditCard
} from "lucide-react"

const iconos = {
  activos: Users,
  vencidos: UserX,
  total: UserCheck,
  ingresos: DollarSign,
  pagos: CreditCard,
}

const colores = {
  activos: "bg-green-100 text-green-700",
  vencidos: "bg-red-100 text-red-700",
  total: "bg-blue-100 text-blue-700",
  ingresos: "bg-yellow-100 text-yellow-700",
  pagos: "bg-purple-100 text-purple-700",
}

export default function Card({ title, value, tipo }) {

  const Icon = iconos[tipo]
  const color = colores[tipo]

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 sm:p-5 flex items-center justify-between">

      <div>
        <p className="text-xs sm:text-sm text-gray-500">
          {title}
        </p>

        <h2 className="text-xl sm:text-2xl font-bold mt-1">
          {value}
        </h2>
      </div>

      <div className={`p-2 sm:p-3 rounded-xl ${color}`}>
        {Icon && <Icon className="w-5 h-5 sm:w-6 sm:h-6" />}
      </div>

    </div>
  )
}