import React from 'react'

function Header({ title = 'FSBOXE', subtitle = 'Federação Sergipana de Boxe', actionLabel, onAction }) {
  return (
    <header className="bg-indigo-700 text-white">
      <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-center">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl font-semibold">{title}</h1>
            <p className="mt-2 text-sm text-indigo-100/90">{subtitle}</p>
          </div>
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="rounded-2xl bg-white px-5 py-3 text-indigo-700 font-semibold transition hover:bg-slate-100"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
