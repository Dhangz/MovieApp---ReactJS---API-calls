import React from 'react'

export default function Error({error}) {
  return (
    <>
        <div className="bg-none h-75vh flex items-center justify-center">
          <div className=" p-8 rounded-lg shadow-lg max-w-md w-full">
            <h1 className="text-4xl font-bold text-blue-900 mb-8">
              {error}
            </h1>
            {/* <p className="text-blue-400 mb-6">
              Start adding movies to your favorites and they will appear here!
            </p> */}
          </div>
        </div>
    </>
  )
}
