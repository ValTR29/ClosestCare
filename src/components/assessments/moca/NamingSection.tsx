// @ts-nocheck
import {useState} from 'react'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {SectionProps} from './types'
import {AssessmentSectionWrapper} from '../shared'
import Image from "next/image";

interface AnimalPrompt {
  id: 'animal1' | 'animal2' | 'animal3'
  label: string
  speakPrompt: string
  imageLabel: string
  imageUrl: string
  placeholder: string
}

export function NamingSection({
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
    animal1: '',
    animal2: '',
    animal3: ''
  })

  const handleSubmit = () => {
    let score = 0
    if (responses.animal1.toLowerCase().includes('lion')) score++
    if (
      responses.animal2.toLowerCase().includes('rhinoceros') ||
      responses.animal2.toLowerCase().includes('rhino')
    ) {
      score++
    }
    if (responses.animal3.toLowerCase().includes('camel')) score++
    onComplete(score)
  }

  const isFormComplete =
    responses.animal1.trim() !== '' &&
    responses.animal2.trim() !== '' &&
    responses.animal3.trim() !== ''

  const answeredCount = Object.values(responses).filter(value => value.trim() !== '').length
  const progressText = `Progress: ${answeredCount} of 3 answered`

  const animalPrompts: AnimalPrompt[] = [
    {
      id: 'animal1',
      label: '1. What animal is this?',
      speakPrompt: 'Name this animal',
      imageLabel: '[Image: Lion]',
      imageUrl: '/moca/lion.jpg',
      placeholder: 'Type the animal name'
    },
    {
      id: 'animal2',
      label: '2. What animal is this?',
      speakPrompt: 'Name this animal',
      imageLabel: '[Image: Rhinoceros]',
      imageUrl: '/moca/rhinoceros.jpg',
      placeholder: 'Type the animal name'
    },
    {
      id: 'animal3',
      label: '3. What animal is this?',
      speakPrompt: 'Name this animal',
      imageLabel: '[Image: Camel]',
      imageUrl: '/moca/camel.jpg',
      placeholder: 'Type the animal name'
    }
  ]

  return (
    <AssessmentSectionWrapper
      sectionNumber="2/8"
      title="Naming"
      subtitle="Identify animals (3 points)"
      onComplete={handleSubmit}
      onBack={onBack}
      onSkip={onSkip}
      isFormComplete={isFormComplete}
      isPracticeMode={isPracticeMode}
      fontSize={fontSize}
      showProgressTracker
      progressText={progressText}
      ProgressIndicator={ProgressIndicator}
      AccessibilityControls={AccessibilityControls}
    >

      <div className="space-y-6">
        {animalPrompts.map(({id, label, speakPrompt, imageLabel, imageUrl, placeholder}) => (
          <div key={id} className="space-y-3">
            <div className="flex items-center justify-between">
              {/*<Label*/}
              {/*  htmlFor={id}*/}
              {/*  className="font-medium text-gray-900"*/}
              {/*  style={{fontSize: `${fontSize * 0.89}px`}}*/}
              {/*>*/}
              {/*  {label}*/}
              {/*</Label>*/}
              <Image src={imageUrl} alt={imageLabel} width={200} height={150}
                     className="rounded-md border border-gray-300 w-full"/>
              {/*{speakText && (*/}
              {/*  <Button*/}
              {/*    variant="ghost"*/}
              {/*    size="sm"*/}
              {/*    onClick={() => speakText(speakPrompt)}*/}
              {/*    className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"*/}
              {/*  >*/}
              {/*    <Volume2 className="w-3.5 h-3.5 mr-1"/>*/}
              {/*    Listen*/}
              {/*  </Button>*/}
              {/*)}*/}
            </div>

            {/*<div className="bg-gray-100 p-4 rounded-lg border border-gray-300 flex items-center justify-center">*/}
            {/*  <p className="text-gray-600 italic" style={{fontSize: `${fontSize * 0.78}px`}}>*/}
            {/*    {imageLabel}*/}
            {/*  </p>*/}
            {/*</div>*/}

            <Input
              id={id}
              value={responses[id]}
              onChange={(e) => setResponses(prev => ({...prev, [id]: e.target.value }))}
              placeholder={placeholder}
              className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
              style={{fontSize: `${fontSize}px`}}
            />
          </div>
        ))}
      </div>
    </AssessmentSectionWrapper>
  )
}
