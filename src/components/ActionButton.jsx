import React from 'react'

function ActionButton({ children, onClick, className = '', style = {}, type = 'button', ...props }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-2xl bg-indigo-700 px-6 py-3 text-base font-semibold text-white transition hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60 ${className}`}
      style={style}
      {...props}
    >
      {children}
    </button>
  )
}

export default ActionButton
