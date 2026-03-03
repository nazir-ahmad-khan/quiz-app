import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ThemeToggle from './components/shared/ThemeToggle.jsx'
import HomePage from './pages/HomePage.jsx'
import QuizSetupPage from './pages/QuizSetupPage.jsx'
import QuizPage from './pages/QuizPage.jsx'
import ResultsPage from './pages/ResultsPage.jsx'
import LeaderboardPage from './pages/LeaderboardPage.jsx'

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
