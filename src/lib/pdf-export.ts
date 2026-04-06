// PDF Export utility using Canvas API
// Note: For production, consider using libraries like jsPDF or Puppeteer

interface AssessmentResult {
  assessmentName: string
  totalScore: number
  maxPossibleScore: number
  percentageScore: number
  dateCompleted: Date
  duration: number
  domainScores: Array<{
    domain: string
    score: number
    maxScore: number
    percentile: number
    interpretation: string
  }>
  overallPercentile: number
  ageAdjustedPercentile: number
  interpretation: string
  recommendations: string[]
  comparisonData?: {
    averageScore: number
    sampleSize: number
    ageGroup: string
  }
}

interface PDFExportOptions {
  includeCharts?: boolean
  includeRecommendations?: boolean
  includeComparisons?: boolean
  logo?: string
  watermark?: string
  format?: 'A4' | 'Letter'
  orientation?: 'portrait' | 'landscape'
}

export class PDFExporter {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private pageWidth: number
  private pageHeight: number
  private margin: number
  private lineHeight: number
  private currentY: number

  constructor(options: PDFExportOptions = {}) {
    this.canvas = document.createElement('canvas')
    this.ctx = this.canvas.getContext('2d')!

    // Set page dimensions (72 DPI)
    if (options.format === 'Letter') {
      this.pageWidth = options.orientation === 'landscape' ? 792 : 612
      this.pageHeight = options.orientation === 'landscape' ? 612 : 792
    } else {
      // A4 default
      this.pageWidth = options.orientation === 'landscape' ? 842 : 595
      this.pageHeight = options.orientation === 'landscape' ? 595 : 842
    }

    this.canvas.width = this.pageWidth
    this.canvas.height = this.pageHeight
    this.margin = 50
    this.lineHeight = 20
    this.currentY = this.margin
  }

  async exportAssessmentResults(
    result: AssessmentResult,
    options: PDFExportOptions = {}
  ): Promise<Blob> {
    // Reset canvas
    this.ctx.fillStyle = 'white'
    this.ctx.fillRect(0, 0, this.pageWidth, this.pageHeight)
    this.currentY = this.margin

    // Draw header
    this.drawHeader(result, options.logo)

    // Draw overview section
    this.drawOverviewSection(result)

    // Draw domain scores
    this.drawDomainScores(result.domainScores)

    // Draw recommendations if included
    if (options.includeRecommendations !== false) {
      this.drawRecommendations(result.recommendations)
    }

    // Draw comparisons if included and available
    if (options.includeComparisons !== false && result.comparisonData) {
      this.drawComparisons(result)
    }

    // Draw charts if included
    if (options.includeCharts) {
      await this.drawCharts(result)
    }

    // Draw footer
    this.drawFooter(options.watermark)

    // Convert canvas to blob
    return new Promise((resolve) => {
      this.canvas.toBlob((blob) => {
        resolve(blob!)
      }, 'image/png')
    })
  }

  private drawHeader(result: AssessmentResult, logo?: string) {
    const ctx = this.ctx

    // Logo (if provided)
    if (logo) {
      // Implementation would load and draw logo image
      this.currentY += 60
    }

    // Title
    ctx.font = 'bold 24px Arial'
    ctx.fillStyle = '#1f2937'
    ctx.fillText('Assessment Results Report', this.margin, this.currentY)
    this.currentY += 40

    // Assessment name
    ctx.font = 'bold 18px Arial'
    ctx.fillStyle = '#374151'
    ctx.fillText(result.assessmentName, this.margin, this.currentY)
    this.currentY += 30

    // Date and duration
    ctx.font = '14px Arial'
    ctx.fillStyle = '#6b7280'
    ctx.fillText(
      `Completed: ${result.dateCompleted.toLocaleDateString()} • Duration: ${result.duration} minutes`,
      this.margin,
      this.currentY
    )
    this.currentY += 40

    // Separator line
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(this.margin, this.currentY)
    ctx.lineTo(this.pageWidth - this.margin, this.currentY)
    ctx.stroke()
    this.currentY += 30
  }

  private drawOverviewSection(result: AssessmentResult) {
    const ctx = this.ctx

    // Section title
    ctx.font = 'bold 16px Arial'
    ctx.fillStyle = '#1f2937'
    ctx.fillText('Overall Performance', this.margin, this.currentY)
    this.currentY += 30

    // Score display
    const scoreBoxX = this.margin
    const scoreBoxY = this.currentY
    const scoreBoxWidth = 200
    const scoreBoxHeight = 80

    // Score box background
    ctx.fillStyle = '#f3f4f6'
    ctx.fillRect(scoreBoxX, scoreBoxY, scoreBoxWidth, scoreBoxHeight)

    // Score box border
    ctx.strokeStyle = '#d1d5db'
    ctx.lineWidth = 2
    ctx.strokeRect(scoreBoxX, scoreBoxY, scoreBoxWidth, scoreBoxHeight)

    // Score text
    ctx.font = 'bold 32px Arial'
    ctx.fillStyle = '#3b82f6'
    ctx.textAlign = 'center'
    ctx.fillText(
      result.totalScore.toString(),
      scoreBoxX + scoreBoxWidth / 2,
      scoreBoxY + 40
    )

    ctx.font = '14px Arial'
    ctx.fillStyle = '#6b7280'
    ctx.fillText(
      `out of ${result.maxPossibleScore}`,
      scoreBoxX + scoreBoxWidth / 2,
      scoreBoxY + 60
    )

    // Percentiles
    const percentileX = scoreBoxX + scoreBoxWidth + 40
    ctx.textAlign = 'left'
    ctx.font = 'bold 14px Arial'
    ctx.fillStyle = '#1f2937'
    ctx.fillText('Percentiles:', percentileX, scoreBoxY + 20)

    ctx.font = '12px Arial'
    ctx.fillStyle = '#6b7280'
    ctx.fillText(
      `Overall: ${result.overallPercentile}th percentile`,
      percentileX,
      scoreBoxY + 40
    )
    ctx.fillText(
      `Age-adjusted: ${result.ageAdjustedPercentile}th percentile`,
      percentileX,
      scoreBoxY + 60
    )

    // Interpretation
    const interpretationX = percentileX + 200
    ctx.font = 'bold 14px Arial'
    ctx.fillStyle = '#1f2937'
    ctx.fillText('Interpretation:', interpretationX, scoreBoxY + 20)

    ctx.font = '12px Arial'
    ctx.fillStyle = this.getInterpretationColor(result.interpretation)
    ctx.fillText(result.interpretation, interpretationX, scoreBoxY + 40)

    this.currentY += scoreBoxHeight + 40
  }

  private drawDomainScores(domainScores: AssessmentResult['domainScores']) {
    const ctx = this.ctx

    // Section title
    ctx.font = 'bold 16px Arial'
    ctx.fillStyle = '#1f2937'
    ctx.textAlign = 'left'
    ctx.fillText('Cognitive Domain Scores', this.margin, this.currentY)
    this.currentY += 30

    // Domain scores table
    const tableX = this.margin
    const tableWidth = this.pageWidth - 2 * this.margin
    const rowHeight = 30
    const colWidths = [150, 80, 80, 100, 120]

    // Table header
    ctx.font = 'bold 12px Arial'
    ctx.fillStyle = '#374151'

    const headers = ['Domain', 'Score', 'Max', 'Percentile', 'Interpretation']
    let currentX = tableX

    headers.forEach((header, index) => {
      ctx.fillText(header, currentX + 10, this.currentY + 20)
      currentX += colWidths[index]
    })

    this.currentY += rowHeight

    // Table rows
    ctx.font = '11px Arial'
    domainScores.forEach((domain, index) => {
      const rowY = this.currentY + index * rowHeight

      // Alternating row background
      if (index % 2 === 0) {
        ctx.fillStyle = '#f9fafb'
        ctx.fillRect(tableX, rowY, tableWidth, rowHeight)
      }

      currentX = tableX
      ctx.fillStyle = '#374151'

      // Domain name
      ctx.fillText(domain.domain, currentX + 10, rowY + 20)
      currentX += colWidths[0]

      // Score
      ctx.fillText(domain.score.toString(), currentX + 10, rowY + 20)
      currentX += colWidths[1]

      // Max score
      ctx.fillText(domain.maxScore.toString(), currentX + 10, rowY + 20)
      currentX += colWidths[2]

      // Percentile
      ctx.fillText(`${domain.percentile}th`, currentX + 10, rowY + 20)
      currentX += colWidths[3]

      // Interpretation
      ctx.fillStyle = this.getInterpretationColor(domain.interpretation)
      ctx.fillText(domain.interpretation, currentX + 10, rowY + 20)
    })

    this.currentY += domainScores.length * rowHeight + 40
  }

  private drawRecommendations(recommendations: string[]) {
    const ctx = this.ctx

    // Section title
    ctx.font = 'bold 16px Arial'
    ctx.fillStyle = '#1f2937'
    ctx.fillText('Recommendations', this.margin, this.currentY)
    this.currentY += 30

    ctx.font = '12px Arial'
    ctx.fillStyle = '#374151'

    recommendations.forEach((recommendation, index) => {
      const bullet = `${index + 1}.`
      const maxWidth = this.pageWidth - 2 * this.margin - 30

      // Draw bullet
      ctx.fillText(bullet, this.margin, this.currentY)

      // Wrap and draw recommendation text
      const words = recommendation.split(' ')
      let line = ''
      const lines: string[] = []

      words.forEach(word => {
        const testLine = line + word + ' '
        const metrics = ctx.measureText(testLine)

        if (metrics.width > maxWidth && line !== '') {
          lines.push(line)
          line = word + ' '
        } else {
          line = testLine
        }
      })
      lines.push(line)

      lines.forEach((line, lineIndex) => {
        ctx.fillText(line.trim(), this.margin + 30, this.currentY + lineIndex * this.lineHeight)
      })

      this.currentY += lines.length * this.lineHeight + 10
    })

    this.currentY += 20
  }

  private drawComparisons(result: AssessmentResult) {
    if (!result.comparisonData) return

    const ctx = this.ctx

    // Section title
    ctx.font = 'bold 16px Arial'
    ctx.fillStyle = '#1f2937'
    ctx.fillText('Age Group Comparison', this.margin, this.currentY)
    this.currentY += 30

    // Comparison data
    ctx.font = '12px Arial'
    ctx.fillStyle = '#374151'

    const comparisons = [
      `Your score: ${result.totalScore}`,
      `Average for ${result.comparisonData.ageGroup}: ${result.comparisonData.averageScore}`,
      `Sample size: ${result.comparisonData.sampleSize.toLocaleString()} people`,
      `Your percentile: ${result.ageAdjustedPercentile}th`
    ]

    comparisons.forEach(comparison => {
      ctx.fillText(comparison, this.margin, this.currentY)
      this.currentY += this.lineHeight
    })

    this.currentY += 30
  }

  private async drawCharts(result: AssessmentResult) {
    // Simple bar chart for domain scores
    const ctx = this.ctx
    const chartX = this.margin
    const chartY = this.currentY
    const chartWidth = this.pageWidth - 2 * this.margin
    const chartHeight = 200

    // Chart title
    ctx.font = 'bold 14px Arial'
    ctx.fillStyle = '#1f2937'
    ctx.fillText('Domain Score Visualization', chartX, chartY)

    const graphY = chartY + 30
    const barWidth = chartWidth / result.domainScores.length - 10
    const maxScore = Math.max(...result.domainScores.map(d => d.maxScore))

    result.domainScores.forEach((domain, index) => {
      const barX = chartX + index * (barWidth + 10)
      const barHeight = (domain.score / maxScore) * (chartHeight - 60)
      const barY = graphY + chartHeight - 60 - barHeight

      // Draw bar
      ctx.fillStyle = '#3b82f6'
      ctx.fillRect(barX, barY, barWidth, barHeight)

      // Draw score label
      ctx.font = '10px Arial'
      ctx.fillStyle = '#1f2937'
      ctx.textAlign = 'center'
      ctx.fillText(domain.score.toString(), barX + barWidth / 2, barY - 5)

      // Draw domain label
      ctx.save()
      ctx.translate(barX + barWidth / 2, graphY + chartHeight - 20)
      ctx.rotate(-Math.PI / 4)
      ctx.fillText(domain.domain, 0, 0)
      ctx.restore()
    })

    this.currentY += chartHeight + 40
  }

  private drawFooter(watermark?: string) {
    const ctx = this.ctx
    const footerY = this.pageHeight - 30

    // Footer line
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(this.margin, footerY - 20)
    ctx.lineTo(this.pageWidth - this.margin, footerY - 20)
    ctx.stroke()

    // Footer text
    ctx.font = '10px Arial'
    ctx.fillStyle = '#9ca3af'
    ctx.textAlign = 'left'
    ctx.fillText(
      `Generated on ${new Date().toLocaleDateString()}`,
      this.margin,
      footerY
    )

    if (watermark) {
      ctx.textAlign = 'right'
      ctx.fillText(watermark, this.pageWidth - this.margin, footerY)
    }
  }

  private getInterpretationColor(interpretation: string): string {
    switch (interpretation.toLowerCase()) {
      case 'excellent':
        return '#059669'
      case 'good':
        return '#0284c7'
      case 'average':
        return '#6b7280'
      case 'below-average':
        return '#d97706'
      case 'concern':
        return '#dc2626'
      default:
        return '#6b7280'
    }
  }
}

// Utility function to trigger download
export function downloadPDFBlob(blob: Blob, filename: string = 'assessment-results.png') {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Example usage function
export async function exportAssessmentResultsToPDF(
  result: AssessmentResult,
  options: PDFExportOptions = {}
): Promise<void> {
  const exporter = new PDFExporter(options)
  const blob = await exporter.exportAssessmentResults(result, options)
  downloadPDFBlob(blob, `${result.assessmentName}-results-${result.dateCompleted.toISOString().split('T')[0]}.png`)
}
