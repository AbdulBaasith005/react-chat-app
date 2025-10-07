import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useSelector, useDispatch } from 'react-redux'
import { setFriends, setCurrentChatUser } from '../features/chatSlice'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function UserList(){
  const dispatch = useDispatch()
  const { token } = useSelector(s => s.auth)
  const { friends } = useSelector(s => s.chat)
  const [q, setQ] = useState('')
  const [results, setResults] = useState([])

  useEffect(()=>{
    if (!token) return
    axios.get(`${API}/api/users/friends`, { headers: { Authorization: `Bearer ${token}` } }).then(r=>{
      dispatch(setFriends(r.data))
    }).catch(()=>{})
  }, [token])

  const search = async (e) => {
    e.preventDefault()
    if (!q) return
    try{
      const res = await axios.get(`${API}/api/users/search?q=${encodeURIComponent(q)}`, { headers: { Authorization: `Bearer ${token}` } })
      setResults(res.data)
    }catch(err){ console.error(err) }
  }

  const addFriend = async (id) => {
    try{
      await axios.post(`${API}/api/users/add-friend`, { friendId: id }, { headers: { Authorization: `Bearer ${token}` } })
      // refresh friends
      const res = await axios.get(`${API}/api/users/friends`, { headers: { Authorization: `Bearer ${token}` } })
      dispatch(setFriends(res.data))
      setResults([])
    }catch(err){ alert(err.response?.data?.message || 'Error') }
  }

  return (
    <div className="userlist">
      <form onSubmit={search} className="search-form">
        <input placeholder="Search username" value={q} onChange={e=>setQ(e.target.value)} style={{width:"270px"}}/>
        <button className="btn-primary" type="submit">Search</button>
      </form>
      <div className="friends">
        {friends.map(f => (
          <div key={f._id} className="friend-item" onClick={()=>dispatch(setCurrentChatUser(f))}>{f.username}</div>
        ))}
      </div>
      {results.length > 0 && (
        <div className="search-results">
          {results.map(r => (
            <div key={r._id} className="result-item">
              <span>{r.username}</span>
              <button className="btn-primary" onClick={()=>addFriend(r._id)}>Add</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
