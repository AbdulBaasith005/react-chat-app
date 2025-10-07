import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Header from './Header'
import UserList from './UserList'
import Chat from './Chat'
import MessageInput from './MessageInput'
import io from 'socket.io-client'
import { addMessage } from '../features/chatSlice'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const socket = io(API)

export default function ChatLayout(){
  const dispatch = useDispatch()
  const { user } = useSelector(s => s.auth)

  useEffect(()=>{
    if (user) socket.emit('online', user.id)
    socket.on('receive_message', (msg) => {
      dispatch(addMessage({ withId: msg.from, message: msg }))
    })
    return ()=> socket.disconnect()
  }, [user])

  return (
    <div className="app-root">
      <div className="left-col">
        <Header />
        <UserList socket={socket} />
      </div>
      <div className="right-col">
        <Chat />
        <MessageInput socket={socket} />
      </div>
    </div>
  )
}
