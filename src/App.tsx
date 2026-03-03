import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ThemeToggle from './components/shared/ThemeToggle'
import HomePage from './pages/HomePage'
import QuizSetupPage from './pages/QuizSetupPage'
import QuizPage from './pages/QuizPage'
import ResultsPage from './pages/ResultsPage'
import LeaderboardPage from './pages/LeaderboardPage'

function App() {
  return (
    <Router>
      <ThemeToggle />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/setup/:categoryId" element={<QuizSetupPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
      </Routes>
    </Router>
  )
}

export default App
