import React from 'react'

function Footer({ children }) {
  return (
    <footer className="bg-indigo-700 text-white">
      <div className="mx-auto max-w-6xl px-6 py-5 text-center text-sm sm:px-10">
        {children || <p>© 2026 Federação Sergipana de Boxe</p>}
      </div>
    </footer>
  )
}

export default Footer
