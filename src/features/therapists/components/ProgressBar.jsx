function ProgressBar({ currentStep, totalSteps }) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="mb-3 flex justify-between text-sm font-semibold text-muted-foreground">
        <span className="text-foreground">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-primary">
          {Math.round(progress)}%
        </span>
      </div>

      {/* Bar Wrapper */}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-muted">
        {/* Fill */}
        <div
          className="
            h-full
            rounded-full
            bg-gradient-to-r
            from-primary
            to-primary-light
            transition-all
            duration-400
            ease-[cubic-bezier(0.4,0,0.2,1)]
            shadow-[0_2px_8px_hsl(var(--primary)/0.3)]
          "
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
