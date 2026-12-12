import './App.css'
import {Route,Routes} from 'react-router-dom'
import Products from './Products';
import Home from './Home';
import Prcing from './Pricing';
import Signup from './Signup';
import Support from './Support';
import About from './About';
import Header from './Header';
import Footer from './Footer';
import { AuthProvider } from './AuthContext';
function App() {
  return (
  <AuthProvider>
    <div className="app-shell">
      <Header/>
      <main>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/register' element={<Signup/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/pricing' element={<Prcing/>} />
          <Route path='/support' element={<Support/>} />
          <Route path='/login' element={<Support/>} />
          <Route path='/products' element={<Products/>} />
        </Routes>
      </main>
      <Footer/>
    </div>
  </AuthProvider>
  )
}

export default App