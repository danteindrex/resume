'use client'

import { PERSONAL_INFO, AVAILABILITY } from '@/lib/constants'
import { useState, useRef } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import Resume from './Resume'

export default function PersonalInfo() {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  const resumeRef = useRef<HTMLDivElement>(null)

  const handleDownloadPDF = async () => {
    if (!resumeRef.current) return

    setIsGeneratingPDF(true)
    try {
      const canvas = await html2canvas(resumeRef.current, { scale: 2 })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4',
      })
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const canvasWidth = canvas.width
      const canvasHeight = canvas.height
      const ratio = canvasWidth / canvasHeight
      const height = pdfWidth / ratio

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, height)
      pdf.save('Dan-Trevor-Matovu-Resume.pdf')
    } catch (error) {
      console.error('Error generating PDF:', error)
    } finally {
      setIsGeneratingPDF(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Main Title */}
      <div>
        <h1 className="akrobat text-sougen-h1 font-normal mb-2 bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
          {PERSONAL_INFO.name}
        </h1>
        <h2 className="rubik text-sougen-h3 font-normal text-emerald-600 mb-4">
          {PERSONAL_INFO.title}
        </h2>
      </div>

      {/* Summary */}
      <div className="max-w-md">
        <p className="text-sougen-p text-gray-700 mb-4">
          {PERSONAL_INFO.summary}
        </p>
      </div>

      {/* Location & Experience */}
      <div className="space-y-2">
        <p className="text-sougen-small text-gray-600">
          📍 {PERSONAL_INFO.location.address}, {PERSONAL_INFO.location.city}, {PERSONAL_INFO.location.country}
        </p>
        <p className="text-sougen-small text-gray-600">
          💼 {PERSONAL_INFO.experience} Experience
        </p>
        <p className="text-sougen-small text-emerald-600 font-semibold">
          ✅ {AVAILABILITY.status}
        </p>
      </div>

      {/* Contact Information */}
      <div className="space-y-2">
        <h4 className="rubik text-sougen-h4 font-semibold text-gray-800 mb-2">
          Contact
        </h4>
        <div className="space-y-1">
          <a 
            href={`mailto:${PERSONAL_INFO.contact.email}`}
            className="block text-sougen-small text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            📧 {PERSONAL_INFO.contact.email}
          </a>
          <a 
            href={`tel:${PERSONAL_INFO.contact.phone}`}
            className="block text-sougen-small text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            📱 {PERSONAL_INFO.contact.phone}
          </a>
          <a 
            href={`https://github.com/${PERSONAL_INFO.contact.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sougen-small text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            🔗 github.com/{PERSONAL_INFO.contact.github}
          </a>
        </div>
      </div>

      {/* Professional Statistics */}
      <div className="grid grid-cols-2 gap-4 max-w-sm">
        <div className="text-center p-3 bg-emerald-50 rounded-lg">
          <div className="text-sougen-h3 font-bold text-emerald-600">
            {PERSONAL_INFO.stats.projectsCompleted}+
          </div>
          <div className="text-sougen-xs text-gray-600">Projects</div>
        </div>
        <div className="text-center p-3 bg-emerald-50 rounded-lg">
          <div className="text-sougen-h3 font-bold text-emerald-600">
            {PERSONAL_INFO.stats.clientSatisfaction}%
          </div>
          <div className="text-sougen-xs text-gray-600">Satisfaction</div>
        </div>
        <div className="text-center p-3 bg-emerald-50 rounded-lg">
          <div className="text-sougen-h3 font-bold text-emerald-600">
            {PERSONAL_INFO.stats.hackathons}+
          </div>
          <div className="text-sougen-xs text-gray-600">Hackathons</div>
        </div>
        <div className="text-center p-3 bg-emerald-50 rounded-lg">
          <div className="text-sougen-h3 font-bold text-emerald-600">
            {PERSONAL_INFO.stats.aiProjects}+
          </div>
          <div className="text-sougen-xs text-gray-600">AI Projects</div>
        </div>
      </div>

      {/* Availability */}
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-400 p-4 rounded-lg text-white">
        <h4 className="rubik text-sougen-h4 font-semibold mb-2">
          Work Preferences
        </h4>
        <div className="space-y-1">
          <p className="text-sougen-small">
            🌍 {AVAILABILITY.workTypes.join(' • ')}
          </p>
          <p className="text-sougen-small">
            🕐 {AVAILABILITY.timezone}
          </p>
          <p className="text-sougen-small">
            🎯 {AVAILABILITY.preferredProjects.join(' • ')}
          </p>
        </div>
      </div>

      {/* PDF Download Button */}
      <div>
        <button
          onClick={handleDownloadPDF}
          disabled={isGeneratingPDF}
          className="w-full rounded-md bg-emerald-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:bg-gray-400"
        >
          {isGeneratingPDF ? 'Generating PDF...' : 'Download Resume PDF'}
        </button>
      </div>

      {/* Hidden Resume for PDF Generation */}
      <div className="absolute -left-full">
        <div ref={resumeRef}>
          <Resume />
        </div>
      </div>
    </div>
  )
}
