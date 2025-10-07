import React, { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../features/authSlice'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function Auth(){
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const dispatch = useDispatch()

  const submit = async (e) => {
    e.preventDefault()
    try{
      if (mode === 'register'){
        const res = await axios.post(`${API}/api/auth/register`, { username: form.username, email: form.email, password: form.password })
        dispatch(setCredentials(res.data))
      } else {
        const res = await axios.post(`${API}/api/auth/login`, { emailOrUsername: form.email || form.username, password: form.password })
        dispatch(setCredentials(res.data))
      }
    }catch(err){
      alert(err.response?.data?.message || 'Error')
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-box" onSubmit={submit}>
        <h2>{mode === 'login' ? 'Login' : 'Register'}</h2>
        {mode === 'register' && (
          <input placeholder="Username" value={form.username} onChange={e=>setForm({...form, username: e.target.value})} />
        )}
        <input placeholder={mode === 'login' ? 'Email or Username' : 'Email'} value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} />
        <div style={{display:'flex', gap:8}}>
          <button type="submit" className="btn-primary">{mode === 'login' ? 'Login' : 'Register'}</button>
          <button type="button" onClick={()=>setMode(mode === 'login' ? 'register' : 'login')} className="btn-ghost">{mode === 'login' ? 'Create account' : 'Have an account?'}</button>
        </div>
      </form>
    </div>
  )
}
