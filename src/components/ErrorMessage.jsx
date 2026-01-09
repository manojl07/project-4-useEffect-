import React from 'react'

const ErrorMessage = ({message}) => {
  return (
    <div className='error'>
      <div className='error-404'>-404-</div>
      <p>{message}</p>
    </div>
  )
}

export default ErrorMessage