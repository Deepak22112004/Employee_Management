import React, { useState } from 'react'

const Newtask = ({ data, onUpdated }) => {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const acceptTask = async () => {
    if (!data?.id) return
    setSubmitting(true)
    setError('')

    try {
      const response = await fetch(`http://localhost:5000/tasks/${data.id}/status`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "active" }),
      })

      let body = null
      try {
        body = await response.json()
      } catch {
        body = null
      }

      if (!response.ok) {
        setError(body?.message || `Failed to accept task. (HTTP ${response.status})`)
        return
      }

      onUpdated?.()
    } catch (err) {
      console.error(err)
      setError("Network error or server unavailable.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="h-full p-6 w-[320px] shrink-0 bg-gray-700/30 backdrop-blur-md border border-gray-600/50 rounded-xl shadow-lg">
        <div className='flex items-center justify-between mb-4'>
          <h2 className='text-blue-300 text-xs font-medium bg-blue-600/20 px-3 py-1 rounded-full'>{data.category}</h2>
          <span className='text-gray-300 text-sm font-medium' >{data.date}</span>
        </div>
        <div className='mb-4'>
          <p className='font-bold text-xl text-gray-100 mb-2'>{data.title}</p>
          <p className='text-sm text-gray-300'>{data.description}</p>
        </div>

        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

        <div className='w-full'>
          <button
            onClick={acceptTask}
            disabled={submitting}
            className='w-full bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700 transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed'
          >
            {submitting ? "Accepting..." : "Accept Task"}
          </button>
        </div>
      </div>
    </>
  )
}

export default Newtask
