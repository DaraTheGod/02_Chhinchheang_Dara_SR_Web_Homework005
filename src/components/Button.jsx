import React from 'react'

function Button({ name }) {
  return (
    <div>
        <button className="flex items-center p-4 h-12 w-full rounded-xl border border-white/10 bg-[#1b2027] text-lg">
            {name}
        </button>
    </div>
  )
}

export default Button