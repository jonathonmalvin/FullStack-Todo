import React, {  useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { verification } from '../features/auth/authSlice'

const VerifyEmail = () => {

  const {token} = useParams() // token ta link theke asbe
  const dispatch = useDispatch()

  const {message, error} = useSelector(state => state.auth)

  useEffect(() => {
    if(token){ //jodi token thake taholei dispatch korbe
      dispatch(verification(token))
    }
  },[])


  return (
    <div>Verifying email please wait...</div>
  )
}

export default VerifyEmail