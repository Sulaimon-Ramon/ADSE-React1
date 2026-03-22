
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Menu from './components/Menu'
import Order from './components/Order'

function App() {
  return (
    <Router>
      <div className="container">
        <Routes>
          <Route path="/" element={<Order />} />
          <Route path="/main" element={
            <>
              <Header />
              <Menu />
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  )
}

export default App
