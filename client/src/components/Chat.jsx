import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import axios from 'axios'
import { setMessages } from '../features/chatSlice'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function Chat(){
  const { token, user } = useSelector(s => s.auth)
  const { currentChatUser, messages } = useSelector(s => s.chat)
  const dispatch = useDispatch()

  useEffect(()=>{
    if (!currentChatUser || !token) return
    axios.get(`${API}/api/messages/${currentChatUser._id}`, { headers: { Authorization: `Bearer ${token}` } }).then(r=>{
      dispatch(setMessages({ with: currentChatUser._id, messages: r.data }))
    }).catch(()=>{})
  }, [currentChatUser, token])

  if (!currentChatUser) return <div className="chat-empty">Select a user to start chat</div>

  const msgs = messages[currentChatUser._id] || []

  return (
    <div className="chat">
      <div className="chat-top">{currentChatUser.username}</div>
      <div className="chat-body">
        {msgs.map(m => (
          <div key={m._id} className={m.from === user.id ? 'msg msg-sent' : 'msg msg-recv'}>
            <div className="msg-content">{m.content}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
