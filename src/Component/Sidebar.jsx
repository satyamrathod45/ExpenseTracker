import React from 'react'
import Icons from './Icons'
import { useState } from 'react'
import { ChevronFirst, ChevronLast } from 'lucide-react'
import {
  House,
  Wallet,
  Calendar,
  User
} from "lucide-react"

const Sidebar = () => {
  const [expanded, setExpanded] = useState(true)
  return (
   <aside className={`h-screen flex-shrink-0 relative z-50 ${expanded ? "absolute" : "relative"}`}>
  <nav
    className={`
      flex flex-col py-10 px-5 h-full shadow-xl
      transition-[width] duration-300
      ${expanded ? "w-72" : "w-20"}
    `}
  >
    {/* Logo */}
    <div className={`flex items-center ${expanded ? "justify-between" : "justify-center"}`}>
      <span
        className={`text-2xl font-bold overflow-hidden transition-[opacity,width] duration-300
        ${expanded ? "opacity-100 w-auto" : "opacity-0 w-0"}`}
      >
        LOGO
      </span>

      <button
        className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? <ChevronFirst /> : <ChevronLast />}
      </button>
    </div>

    {/* Icons */}
    <div className="icons flex flex-col gap-8 mt-10">
      <Icons text="Home" isExpanded={expanded}><House size={28} /></Icons>
      <Icons text="Wallet" isExpanded={expanded}><Wallet size={28} /></Icons>
      <Icons text="Calendar" isExpanded={expanded}><Calendar size={28} /></Icons>
      <Icons text="Profile" isExpanded={expanded}><User size={28} /></Icons>
    </div>
  </nav>
</aside>

  )
}

export default Sidebar