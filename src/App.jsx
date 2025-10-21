
import { Route, Routes, UNSAFE_WithComponentProps } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import History from './pages/History'
import PageNotFound from './pages/PageNotFound'
import UserForm from './pages/UserForm'
import ResumeGenerator from './pages/ResumeGenerator'
import Header from './components/Header'
import Footer from './components/Footer'



function App() {


  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<LandingPage />}></Route>
        <Route path='/history' element={<History />}></Route>

        <Route path='/form' element={<UserForm />}></Route>
        <Route path='/resume' element={<ResumeGenerator />}></Route>
        <Route path='/*' element={<PageNotFound />}></Route>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
