import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../features/authSlice'

export default function Header(){
  const { user } = useSelector(s => s.auth)
  const dispatch = useDispatch()
  return (
    <div className="header">
      <div className="header-left">
        <div className="header-username">{user?.username}</div>
      </div>
      <div className="header-right">
        <button className="btn-logout" onClick={()=>dispatch(logout())}>Logout</button>
      </div>
    </div>
  )
}
