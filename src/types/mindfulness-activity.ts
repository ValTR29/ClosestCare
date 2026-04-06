export interface MindfulnessActivity {
  id: number
  title: string
  description: string
  image: string
  duration: number
  difficulty: "Easy" | "Moderate" | "Challenging"
  benefits: string[]
  mindfulnessAreas: string[]
  videoUrl: string
  longDescription?: string
  practiceTips?: string[]
}
