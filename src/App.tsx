import { BrowserRouter } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './infrastructure/ui/context/AuthContext'
import { AppRouter } from './infrastructure/ui/routes/AppRouter'

function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
