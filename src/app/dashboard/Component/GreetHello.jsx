import React from 'react'

const GreetHello = (props) => {
  return (
    <div className="mx-auto flex max-w-7xl flex-col px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Your learning workspace</p>
          <h1 className="mt-2 text-center font-display text-3xl font-black text-navy-950 sm:text-4xl">
            {props.isTeamMember ? 'Team Member' : 'Student'} Dashboard
          </h1>
          <p className="text-center text-gray-600 text-sm sm:text-base">
            {props.isTeamMember ? 'Welcome to your Varunam team member dashboard.' : 'Welcome to your student dashboard.'}
          </p>
    </div>
  )
}

export default GreetHello
