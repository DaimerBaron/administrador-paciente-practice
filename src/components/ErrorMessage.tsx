import React from 'react'

type Props = {
    children: React.ReactNode
}

const ErrorMessage = ({children}: Props ) => {
  return (
    <div className='text-red-600 absolute'>
        {children}
    </div>
  )
}

export default ErrorMessage