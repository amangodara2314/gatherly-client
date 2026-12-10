import { QueryClientProvider } from "@tanstack/react-query"
import { BrowserRouter } from "react-router-dom"
import { Provider } from "react-redux"
import store from "./store"
import { AuthInitializer } from "./features/auth/AuthInitializer"
import { queryClient } from "./lib/queryClient"
import { AppRouter } from "./routes/AppRouter"
import { Toaster } from "./components/ui/sonner"

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <BrowserRouter>
          <AuthInitializer />
          <AppRouter />
          <Toaster />
        </BrowserRouter>
      </Provider>
    </QueryClientProvider>
  )
}

export default App
