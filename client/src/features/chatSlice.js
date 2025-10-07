import { createSlice } from '@reduxjs/toolkit'

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    currentChatUser: null,
    friends: [],
    messages: {}
  },
  reducers: {
    setFriends(state, action) { state.friends = action.payload },
    setCurrentChatUser(state, action) { state.currentChatUser = action.payload },
    setMessages(state, action) { state.messages[action.payload.with] = action.payload.messages },
    addMessage(state, action) {
      const { withId, message } = action.payload
      state.messages[withId] = state.messages[withId] || []
      state.messages[withId].push(message)
    }
  }
})

export const { setFriends, setCurrentChatUser, setMessages, addMessage } = chatSlice.actions
export default chatSlice.reducer
