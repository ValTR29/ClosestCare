export interface PhysicalActivity {
  id: number
  title: string
  description: string
  image: string
  duration: number
  difficulty: "Easy" | "Moderate" | "Challenging"
  materials?: string[]
  benefits: string[]
  focusAreas: string[]
  target: string[]
  category: string
  videoUrl: string
  longDescription?: string
  safetyTips?: string[]
}
