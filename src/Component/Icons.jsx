import React, { useState } from "react"

const Icons = ({ children, text, isExpanded }) => {
  const [hover, setHover] = useState(false)

  return (
    <div
      className="flex items-center gap-4 relative cursor-pointer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="icon shrink-0">
        {children}
      </div>

      <div
        className={`transition-all overflow-hidden
        ${isExpanded ? "w-auto opacity-100" : "w-0 opacity-0"}`}
      >
        {text}
      </div>

      {!isExpanded && hover && (
        <div
          className="
            absolute left-14
            bg-blue-300 text-white text-sm
            rounded-md px-2 py-1 whitespace-nowrap
            transition-all
            duration-200
          "
        >
          {text}
        </div>
      )}
    </div>
  )
}

export default Icons
