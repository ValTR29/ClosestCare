// @ts-nocheck
import {useState} from 'react'
import {Button} from '@/components/ui/button'
import {SectionProps} from './types'
import {EnhancedDrawingCanvas} from '@/components/ui/enhanced-drawing-canvas'
import {AssessmentSectionWrapper} from '../shared'

export function VisuospatialSection({
  onComplete,
  onBack,
  onSkip,
  isPracticeMode = false,
  fontSize = 18,
                                      ProgressIndicator,
                                      AccessibilityControls
}: SectionProps) {
  const [trailSequence, setTrailSequence] = useState<(number | string)[]>([])
  const [trailComplete, setTrailComplete] = useState(false)
  const [cubeDrawing, setCubeDrawing] = useState<string>('')
  const [clockDrawing, setClockDrawing] = useState<string>('')

  const expectedSequence = [1, 'A', 2, 'B', 3, 'C', 4, 'D', 5, 'E']

  const handleTrailClick = (value: number | string) => {
    const nextExpected = expectedSequence[trailSequence.length]

    if (value === nextExpected) {
      const newSequence = [...trailSequence, value]
      setTrailSequence(newSequence)

      if (newSequence.length === expectedSequence.length) {
        setTrailComplete(true)
      }
    }
  }

  const resetTrail = () => {
    setTrailSequence([])
    setTrailComplete(false)
  }

  const handleSubmit = () => {
    // Trail making worth 2 points, cube worth 2 points, clock worth 1 point (capped at 5)
    let score = 0
    if (trailComplete) score += 2
    if (cubeDrawing) score += 2
    if (clockDrawing) score += 1

    onComplete(Math.min(score, 5))
  }

  const isFormComplete = trailComplete && cubeDrawing !== '' && clockDrawing !== ''
  const tasksCompleted = (trailComplete ? 1 : 0) + (cubeDrawing ? 1 : 0) + (clockDrawing ? 1 : 0)
  const progressText = `Tasks completed: ${tasksCompleted} of 3`

  const trailNodes = isPracticeMode
    ? expectedSequence.map((value, index) => {
        // Circular layout for practice mode
        const angle = ((index * 360) / expectedSequence.length) * (Math.PI / 180)
        const radius = 180
        const centerX = 400
        const centerY = 225
        const x = centerX + radius * Math.cos(angle)
        const y = centerY + radius * Math.sin(angle)
        return { value, x, y }
      })
    : [
        // Randomized but fixed positions for real assessment (more challenging)
        { value: 1, x: 120, y: 180 },
        { value: 'A', x: 380, y: 80 },
        { value: 2, x: 220, y: 350 },
        { value: 'B', x: 580, y: 280 },
        { value: 3, x: 480, y: 150 },
        { value: 'C', x: 150, y: 80 },
        { value: 4, x: 650, y: 120 },
        { value: 'D', x: 320, y: 240 },
        { value: 5, x: 500, y: 380 },
        {value: 'E', x: 720, y: 340}
      ]

  const cubeReference = (
    <div className="flex justify-center items-center p-4">
      <svg width="200" height="200" viewBox="0 0 200 200" className="max-w-full">
        <polygon points="60,80 140,80 140,160 60,160" fill="none" stroke="#374151" strokeWidth="2"/>
        <polygon points="90,50 170,50 170,130 90,130" fill="none" stroke="#374151" strokeWidth="2"/>
        <line x1="60" y1="80" x2="90" y2="50" stroke="#374151" strokeWidth="2"/>
        <line x1="140" y1="80" x2="170" y2="50" stroke="#374151" strokeWidth="2"/>
        <line x1="140" y1="160" x2="170" y2="130" stroke="#374151" strokeWidth="2"/>
        <line x1="60" y1="160" x2="90" y2="130" stroke="#374151" strokeWidth="2"/>
      </svg>
    </div>
  )

  const clockReference = (
    <div className="flex justify-center items-center p-4">
      <svg width="200" height="200" viewBox="0 0 200 200" className="max-w-full">
        <circle cx="100" cy="100" r="80" fill="none" stroke="#374151" strokeWidth="2"/>
        <text x="100" y="35" textAnchor="middle" fontSize="14" fill="#374151">
          12
        </text>
        <text x="155" y="55" textAnchor="middle" fontSize="14" fill="#374151">
          1
        </text>
        <text x="175" y="105" textAnchor="middle" fontSize="14" fill="#374151">
          3
        </text>
        <text x="155" y="155" textAnchor="middle" fontSize="14" fill="#374151">
          5
        </text>
        <text x="100" y="175" textAnchor="middle" fontSize="14" fill="#374151">
          6
        </text>
        <text x="45" y="155" textAnchor="middle" fontSize="14" fill="#374151">
          7
        </text>
        <text x="25" y="105" textAnchor="middle" fontSize="14" fill="#374151">
          9
        </text>
        <text x="45" y="55" textAnchor="middle" fontSize="14" fill="#374151">
          11
        </text>
        <line x1="100" y1="100" x2="65" y2="55" stroke="#374151" strokeWidth="4" strokeLinecap="round"/>
        <line x1="100" y1="100" x2="135" y2="70" stroke="#374151" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="100" cy="100" r="4" fill="#374151"/>
      </svg>
    </div>
  )

  return (
      <AssessmentSectionWrapper
          sectionNumber="1/8"
          title="Visuospatial/Executive Functions"
          subtitle="Drawing and visual tasks (5 points)"
          onComplete={handleSubmit}
          onBack={onBack}
          onSkip={onSkip}
          isFormComplete={isFormComplete}
          isPracticeMode={isPracticeMode}
          fontSize={fontSize}
          showProgressTracker
          progressText={progressText}
          continueLabel="Continue"
          ProgressIndicator={ProgressIndicator}
          AccessibilityControls={AccessibilityControls}
      >

        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900" style={{fontSize: `${fontSize * 0.89}px`}}>
              1. Trail Making (Alternation Task)
            </h3>
            <p className="text-gray-600 mb-2" style={{fontSize: `${fontSize * 0.78}px`}}>
              Click the circles in order: 1-A-2-B-3-C-4-D-5-E
            </p>

            {!trailComplete && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                  <p className="text-blue-700 font-medium text-sm">
                    Next: {expectedSequence[trailSequence.length]}
                  </p>
                  <p className="text-blue-600 text-xs mt-1">
                    Progress: {trailSequence.length}/{expectedSequence.length}
                  </p>
                </div>
            )}

            {trailComplete && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                  <p className="text-green-700 font-medium text-sm">✓ Trail completed successfully!</p>
                </div>
            )}

            <div
                className="relative bg-white border-2 border-gray-300 rounded-lg overflow-hidden"
                style={{height: '450px'}}
            >
              <style>{`
              @keyframes pulse-ring {
                0%, 100% {
                  opacity: 0.3;
                }
                50% {
                  opacity: 0;
                }
              }
              .pulse-ring-1 {
                animation: pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
              }
            `}</style>
              <svg width="800" height="450" viewBox="0 0 800 450" className="w-full h-full">
                {trailSequence.map((_, index) => {
                  if (index === 0) return null
                  const from = trailNodes[index - 1]
                  const to = trailNodes[index]
                  return (
                      <line
                          key={`line-${index}`}
                          x1={from.x}
                          y1={from.y}
                          x2={to.x}
                          y2={to.y}
                          stroke="#3b82f6"
                          strokeWidth="3"
                          strokeLinecap="round"
                      />
                  )
                })}

                {trailNodes.map((node, index) => {
                  const isCompleted = index < trailSequence.length
                  const isCurrent = index === trailSequence.length
                  const isNumber = typeof node.value === 'number'

                  return (
                      <g key={`node-${index}`}>
                        {isCurrent && !trailComplete && (
                            <circle
                                cx={node.x}
                                cy={node.y}
                                r="38"
                                fill="none"
                                stroke="#3b82f6"
                                strokeWidth="1.5"
                                className="pulse-ring-1"
                            />
                        )}

                        <circle
                            cx={node.x}
                            cy={node.y}
                            r="28"
                            fill={isCompleted ? '#3b82f6' : isCurrent ? '#dbeafe' : 'white'}
                            stroke={isCompleted ? '#2563eb' : isCurrent ? '#3b82f6' : isNumber ? '#6b7280' : '#f59e0b'}
                            strokeWidth={isCurrent ? '3' : '2'}
                            className={
                              !isCompleted && !trailComplete ? 'cursor-pointer hover:fill-gray-100 transition-all' : ''
                            }
                            onClick={() => !trailComplete && handleTrailClick(node.value)}
                        />
                        <text
                            x={node.x}
                            y={node.y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize="18"
                            fontWeight="600"
                            fill={isCompleted ? 'white' : isCurrent ? '#3b82f6' : isNumber ? '#374151' : '#f59e0b'}
                            className="pointer-events-none select-none"
                        >
                          {node.value}
                        </text>
                      </g>
                  )
                })}
              </svg>

              {!trailComplete && trailSequence.length > 0 && (
                  <Button
                      onClick={resetTrail}
                      variant="outline"
                      size="sm"
                      className="absolute bottom-3 right-3 text-xs"
                  >
                    Reset
                  </Button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900" style={{fontSize: `${fontSize * 0.89}px`}}>
              2. Copy the Cube
            </h3>
            <EnhancedDrawingCanvas
                width={600}
                height={400}
                onDrawingChange={(dataURL) => setCubeDrawing(dataURL)}
                showGrid={false}
                allowZoom={false}
                referenceImage={cubeReference}
            />
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900" style={{fontSize: `${fontSize * 0.89}px`}}>
              3. Draw a Clock (10 past 11)
            </h3>
            <EnhancedDrawingCanvas
                width={600}
                height={400}
                onDrawingChange={(dataURL) => setClockDrawing(dataURL)}
                showGrid={false}
                allowZoom={false}
                referenceImage={clockReference}
            />
          </div>
        </div>
      </AssessmentSectionWrapper>
  )
}
