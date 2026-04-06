// @ts-nocheck
import { useState } from 'react'
import { SectionProps } from './types'
import { AssessmentSectionWrapper, QuestionInput } from '../shared'

export function OrientationSection({
  onComplete,
  onBack,
  onSkip,
  isPracticeMode = false,
  fontSize = 18,
  speakText,
  ProgressIndicator,
  AccessibilityControls
}: SectionProps) {
  const [responses, setResponses] = useState({
    date: '',
    month: '',
    year: '',
    day: '',
    place: '',
    city: ''
  })

  const handleSubmit = () => {
    let score = 0
    const now = new Date()

    // Date (1 point)
    const dateStr = responses.date.trim()
    if (dateStr === now.getDate().toString()) score++

    // Month (1 point)
    const monthStr = responses.month.toLowerCase().trim()
    const currentMonth = now.toLocaleString('en-US', { month: 'long' }).toLowerCase()
    if (monthStr === currentMonth || monthStr === (now.getMonth() + 1).toString()) score++

    // Year (1 point)
    const yearStr = responses.year.trim()
    if (yearStr === now.getFullYear().toString()) score++

    // Day of week (1 point)
    const dayStr = responses.day.toLowerCase().trim()
    const currentDay = now.toLocaleString('en-US', { weekday: 'long' }).toLowerCase()
    if (dayStr === currentDay) score++

    // Place and City are subjective - for practice/self-assessment, we'll score if filled
    // In real assessment, these would be manually scored
    if (responses.place.trim() !== '') score++
    if (responses.city.trim() !== '') score++

    onComplete(score)
  }

  const isFormComplete = responses.date.trim() !== '' &&
                         responses.month.trim() !== '' &&
                         responses.year.trim() !== '' &&
                         responses.day.trim() !== '' &&
                         responses.place.trim() !== '' &&
                         responses.city.trim() !== ''

  const progressText = `Progress: ${Object.values(responses).filter(r => r.trim() !== '').length} of 6 answered`

  return (
    <AssessmentSectionWrapper
      sectionNumber="8/8"
      title="Orientation"
      subtitle="Time and place awareness (6 points)"
      onComplete={handleSubmit}
      onBack={onBack}
      onSkip={onSkip}
      isFormComplete={isFormComplete}
      isPracticeMode={isPracticeMode}
      fontSize={fontSize}
      showProgressTracker
      progressText={progressText}
      continueLabel="Complete Assessment"
      ProgressIndicator={ProgressIndicator}
      AccessibilityControls={AccessibilityControls}
    >

      <div className="space-y-5">
        <QuestionInput
          id="date"
          label="1. What is today's date? (number)"
          value={responses.date}
          onChange={(value) => setResponses(prev => ({ ...prev, date: value }))}
          placeholder="Day of month (1-31)"
          fontSize={fontSize}
          speakText={speakText}
          type="number"
          min={1}
          max={31}
          hint="Enter the day of the month (e.g., 15)"
        />

        <QuestionInput
          id="month"
          label="2. What month is it?"
          value={responses.month}
          onChange={(value) => setResponses(prev => ({ ...prev, month: value }))}
          placeholder="Current month"
          fontSize={fontSize}
          speakText={speakText}
          hint="Enter the current month (e.g., January or 1)"
        />

        <QuestionInput
          id="year"
          label="3. What year is it?"
          value={responses.year}
          onChange={(value) => setResponses(prev => ({ ...prev, year: value }))}
          placeholder="Current year"
          fontSize={fontSize}
          speakText={speakText}
          type="number"
          hint="Enter the current year (e.g., 2025)"
        />

        <QuestionInput
          id="day"
          label="4. What day of the week is it?"
          value={responses.day}
          onChange={(value) => setResponses(prev => ({ ...prev, day: value }))}
          placeholder="Day of the week"
          fontSize={fontSize}
          speakText={speakText}
          hint="Enter the current day of the week (e.g., Monday)"
        />

        <QuestionInput
          id="place"
          label="5. What is the name of this place?"
          value={responses.place}
          onChange={(value) => setResponses(prev => ({ ...prev, place: value }))}
          placeholder="Place name"
          fontSize={fontSize}
          speakText={speakText}
          hint="Name of the building, clinic, or facility (e.g., hospital name, clinic name, your home)"
        />

        <QuestionInput
          id="city"
          label="6. What city are you in?"
          value={responses.city}
          onChange={(value) => setResponses(prev => ({ ...prev, city: value }))}
          placeholder="City name"
          fontSize={fontSize}
          speakText={speakText}
          hint="Name of the city where you are currently located"
        />
      </div>
    </AssessmentSectionWrapper>
  )
}
