import { createSlice, createAsyncThunk  } from '@reduxjs/toolkit'
import axios from 'axios'

// api http:localhost:3000/users
export const authUser = createAsyncThunk('auth/authUser', async () => {
  const response = await axios.get('http://localhost:3000/users')
  return response.data
})

const initialState = {
  users: [],
  isAuthenticated: false,
  isLoading: false,
  error: null,
  user: null,
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const { email, password } = action.payload
      const user = state.users.find(
        (u) => u.email === email && u.pw === password
      )
      console.log(state.users);
      console.log(JSON.stringify(user));
      if (user) {
        state.isAuthenticated = true
        state.user = user
      } else {
        state.isAuthenticated = false
      }
    },
    logout: (state) => {
      state.isAuthenticated = false
    },
  },
  extraReducers: (builder) => {
    builder
    .addCase(authUser.pending, (state) => {
      state.isLoading = true

    })
    .addCase(authUser.fulfilled, (state, action) => {
      state.users = action.payload
      state.isLoading = false

      console.log('Users fetched successfully:', action.payload)
    })
    .addCase(authUser.rejected, (state, action) => {
      console.error('Failed to fetch users:', action.error)
      state.isLoading = false
      state.error = action.error.message

    })
  }, 

})

// Action creators are generated for each case reducer function
export const { login, logout } = authSlice.actions

export default authSlice.reducer