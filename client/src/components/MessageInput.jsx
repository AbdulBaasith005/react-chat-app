import React, { useState } from 'react'
import axios from 'axios'
import { useSelector, useDispatch } from 'react-redux'
import { addMessage } from '../features/chatSlice'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function MessageInput({ socket }){
  const [text, setText] = useState('')
  const { token, user } = useSelector(s => s.auth)
  const { currentChatUser } = useSelector(s => s.chat)
  const dispatch = useDispatch()

  const send = async () => {
    if (!text || !currentChatUser) return
    const payload = { to: currentChatUser._id, content: text }
    try{
      const res = await axios.post(`${API}/api/messages`, payload, { headers: { Authorization: `Bearer ${token}` } })
      // emit via socket
      socket.emit('send_message', { ...res.data, from: user.id })
      dispatch(addMessage({ withId: currentChatUser._id, message: res.data }))
      setText('')
    }catch(err){ console.error(err) }
  }

  return (
    <div className="message-input">
      <input placeholder="Type a message" value={text} onChange={e=>setText(e.target.value)} />
      <button className="btn-send" onClick={send}>Send</button>
    </div>
  )
}
