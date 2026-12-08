import type { Brochure, Project } from '../types/models'

const palette = {
  ink: [32, 39, 36] as [number, number, number],
  accent: [166, 111, 76] as [number, number, number],
  limestone: [245, 243, 237] as [number, number, number],
  muted: [116, 123, 118] as [number, number, number],
  surface: [252, 251, 247] as [number, number, number],
  border: [221, 217, 207] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
}

async function getCoverImage(url: string): Promise<string | null> {
  try {
    const response = await fetch(url)
    if (!response.ok) return null
    const blob = await response.blob()
    return await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null)
      reader.onerror = () => reject(reader.error)
      reader.readAsDataURL(blob)
    })
  } catch {
    return null
  }
}

export async function downloadBrochurePdf(project: Project, brochure: Brochure) {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true })
  const coverImage = await getCoverImage(project.coverImage)

  const header = (pageNumber: number) => {
    pdf.setFillColor(...palette.surface)
    pdf.rect(0, 0, 210, 297, 'F')
    pdf.setDrawColor(...palette.border)
    pdf.setLineWidth(0.25)
    pdf.line(18, 24, 192, 24)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(8)
    pdf.setTextColor(...palette.ink)
    pdf.text('BUILDCRAFT', 18, 16)
    pdf.setFont('helvetica', 'normal')
    pdf.setTextColor(...palette.muted)
    pdf.text(project.title.toUpperCase(), 192, 16, { align: 'right' })
    pdf.text(String(pageNumber).padStart(2, '0'), 192, 286, { align: 'right' })
  }

  const writeWrapped = (text: string, x: number, y: number, maxWidth: number, lineHeight = 5) => {
    const lines = pdf.splitTextToSize(text, maxWidth) as string[]
    pdf.text(lines, x, y)
    return y + lines.length * lineHeight
  }

  // Cover page
  pdf.setFillColor(...palette.ink)
  pdf.rect(0, 0, 210, 297, 'F')
  if (coverImage) {
    try {
      pdf.addImage(coverImage, 'JPEG', 0, 0, 210, 178, undefined, 'FAST')
    } catch {
      pdf.setFillColor(...palette.accent)
      pdf.rect(0, 0, 210, 178, 'F')
    }
  } else {
    pdf.setFillColor(...palette.accent)
    pdf.rect(0, 0, 210, 178, 'F')
  }
  pdf.setFillColor(...palette.ink)
  pdf.rect(0, 178, 210, 119, 'F')
  pdf.setTextColor(...palette.white)
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(10)
  pdf.text('BUILDCRAFT', 18, 16)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(7)
  pdf.text('PROJECT DOCUMENTATION', 192, 16, { align: 'right' })
  pdf.setTextColor(...palette.accent)
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(8)
  pdf.text(`${project.category.toUpperCase()}  /  ${project.location.toUpperCase()}`, 18, 198)
  pdf.setTextColor(...palette.white)
  pdf.setFont('times', 'bold')
  pdf.setFontSize(34)
  const titleLines = pdf.splitTextToSize(project.title, 174) as string[]
  pdf.text(titleLines, 18, 220)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(9)
  pdf.setTextColor(220, 220, 215)
  writeWrapped(brochure.description, 18, 250, 174, 4)
  pdf.setTextColor(...palette.accent)
  pdf.setFont('helvetica', 'bold')
  pdf.text(`₹${brochure.price}  /  ${brochure.format}  /  ${brochure.pages} pages`, 18, 282)

  // Overview page
  pdf.addPage()
  header(2)
  pdf.setTextColor(...palette.accent)
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(8)
  pdf.text('PROJECT OVERVIEW', 18, 42)
  pdf.setTextColor(...palette.ink)
  pdf.setFont('times', 'bold')
  pdf.setFontSize(28)
  writeWrapped(project.title, 18, 58, 174, 10)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(10)
  pdf.setTextColor(...palette.muted)
  writeWrapped(project.description, 18, 82, 174, 5)

  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(8)
  pdf.setTextColor(...palette.accent)
  pdf.text('PUBLIC PROJECT INFORMATION', 18, 128)
  let y = 144
  Object.entries(project.publicFields).forEach(([key, value], index) => {
    const column = index % 2
    const x = column === 0 ? 18 : 105
    if (column === 0 && index > 0) y += 28
    pdf.setDrawColor(...palette.border)
    pdf.line(x, y - 9, column === 0 ? 92 : 192, y - 9)
    pdf.setTextColor(...palette.muted)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(7)
    pdf.text(key.replace(/([A-Z])/g, ' $1').toUpperCase(), x, y)
    pdf.setTextColor(...palette.ink)
    pdf.setFont('times', 'bold')
    pdf.setFontSize(15)
    pdf.text(value, x, y + 10)
  })

  pdf.setFillColor(...palette.ink)
  pdf.roundedRect(18, 226, 174, 42, 2, 2, 'F')
  pdf.setTextColor(...palette.white)
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(8)
  pdf.text(brochure.title.toUpperCase(), 28, 238)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(8)
  pdf.setTextColor(220, 220, 215)
  writeWrapped(brochure.description, 28, 248, 154, 4)

  // Three document sections
  const sectionCount = Math.min(3, brochure.included.length)
  for (let index = 0; index < sectionCount; index += 1) {
    pdf.addPage()
    header(index + 3)
    pdf.setTextColor(...palette.accent)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(8)
    pdf.text(`DOCUMENT SECTION ${String(index + 1).padStart(2, '0')}`, 18, 42)
    pdf.setTextColor(...palette.ink)
    pdf.setFont('times', 'bold')
    pdf.setFontSize(27)
    writeWrapped(brochure.included[index], 18, 58, 174, 9)

    pdf.setFillColor(...palette.surface)
    pdf.roundedRect(18, 82, 174, 72, 2, 2, 'F')
    pdf.setDrawColor(...palette.border)
    pdf.roundedRect(18, 82, 174, 72, 2, 2, 'S')
    pdf.setTextColor(...palette.muted)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(9)
    writeWrapped(
      `${brochure.included[index]} is presented here as part of the complete documentation for ${project.title}.`,
      30,
      98,
      150,
      5,
    )
    pdf.setTextColor(...palette.accent)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(8)
    pdf.text('INCLUDED BROCHURE CONTENT', 30, 132)

    pdf.setTextColor(...palette.ink)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(9)
    let itemY = 166
    brochure.included.forEach((item, itemIndex) => {
      const x = itemIndex % 2 === 0 ? 18 : 105
      if (itemIndex > 0 && itemIndex % 2 === 0) itemY += 24
      const dotColor = itemIndex === index ? palette.accent : palette.border
      pdf.setFillColor(dotColor[0], dotColor[1], dotColor[2])
      pdf.circle(x + 2, itemY - 2, 1.4, 'F')
      pdf.text(item, x + 8, itemY)
    })

    pdf.setFont('times', 'italic')
    pdf.setFontSize(13)
    pdf.setTextColor(...palette.muted)
    pdf.text(project.location, 18, 250)
  }

  pdf.save(`${brochure.id}-brochure.pdf`)
}
