import Timer from '../shared/Timer'
import ProgressBar from '../shared/ProgressBar'

export default function QuizHeader({
  categoryName,
  questionNumber,
  totalQuestions,
  timeLeft,
  totalTime,
}) {
  const progressPercentage =
    totalQuestions > 0 ? (questionNumber / totalQuestions) * 100 : 0

  return (
    <div className="w-full space-y-4">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        {/* Category name */}
        <div className="flex flex-col">
          <span className="text-sm dark:text-white/50 text-gray-500 font-medium">
            {categoryName}
          </span>
          <span className="text-lg font-bold dark:text-white text-gray-900">
            {questionNumber}{' '}
            <span className="dark:text-white/40 text-gray-400 font-normal">
              / {totalQuestions}
            </span>
          </span>
        </div>

        {/* Timer */}
        <Timer timeLeft={timeLeft} totalTime={totalTime} />
      </div>

      {/* Progress bar */}
      <ProgressBar value={progressPercentage} height="sm" />
    </div>
  )
}
