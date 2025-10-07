import React, { useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Auth from './components/Auth'
import ChatLayout from './components/ChatLayout'

export default function App(){
  const { user } = useSelector(state => state.auth)
  const navigate = useNavigate()

  useEffect(()=>{
    if (!user) navigate('/auth')
    else navigate('/chat')
  }, [user])

  return (
    <Routes>
      <Route path="/auth" element={<Auth/>} />
      <Route path="/chat/*" element={<ChatLayout/>} />
      <Route path="/" element={<Auth/>} />
    </Routes>
  )
}
