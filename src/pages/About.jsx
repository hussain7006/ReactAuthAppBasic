import React from 'react'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">About</h2>
      <p className="mt-2">This is the about page for the sample router.</p>
      <Link to="/" className="text-blue-600 underline">Home</Link>
    </div>
  )
}
