// export interface CognitiveActivity {
//   id: number
//   title: string
//   description: string
//   image: string
//   duration: number
//   difficulty: "Easy" | "Moderate" | "Challenging"
//   benefits: string[]
//   cognitiveAreas: string[]
//   videoUrl: string
//   longDescription?: string
//   tips?: string[]
// }

export interface CognitiveActivity {
  id: string
  title: string
  description: string
  image?: string
  duration: number
  difficulty: string
  cognitiveAreas: string[]
  materials?: string[]
  steps?: string[]
  benefits?: string[]
  tips?: string[]
  instructions?: string[]
  videoUrl?: string
  gameType?: string
  gameUrl?: string
  isInstrument?: boolean
  instrumentType?: string
}
