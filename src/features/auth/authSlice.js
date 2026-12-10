import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  accessToken: null,
  user: null,
  isInitializing: true,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    sessionRestoreStarted(state, action) {
      state.accessToken = action.payload.accessToken
      state.user = null
      state.isInitializing = true
    },
    sessionRestored(state, action) {
      state.accessToken = action.payload.accessToken
      state.user = action.payload.user
      state.isInitializing = false
    },
    sessionRestoreFailed(state) {
      state.accessToken = null
      state.user = null
      state.isInitializing = false
    },
    loggedOut(state) {
      state.accessToken = null
      state.user = null
      state.isInitializing = false
    },
  },
})

export const {
  loggedOut,
  sessionRestoreFailed,
  sessionRestoreStarted,
  sessionRestored,
} = authSlice.actions
export default authSlice.reducer
