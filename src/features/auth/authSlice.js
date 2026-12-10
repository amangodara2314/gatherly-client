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

export const { loggedOut, sessionRestored, sessionRestoreFailed } =
  authSlice.actions
export default authSlice.reducer
