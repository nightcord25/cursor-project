import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import BoardList from './components/BoardList'
import BoardDetail from './components/BoardDetail'
import BoardWrite from './components/BoardWrite'
import BoardEdit from './components/BoardEdit'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <div className="container">
            <h1>게시판</h1>
          </div>
        </header>
        <main className="container">
          <Routes>
            <Route path="/" element={<BoardList />} />
            <Route path="/board/:id" element={<BoardDetail />} />
            <Route path="/write" element={<BoardWrite />} />
            <Route path="/edit/:id" element={<BoardEdit />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

