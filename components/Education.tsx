'use client'

const education = [
  {
    institution: 'UICT',
    degree: 'Diploma in Computer Science',
    year: '2023',
  },
]

const certifications = [
  {
    name: 'CS50 Python Certificate',
    issuer: 'Harvard University',
    year: '2023',
  },
  {
    name: 'Business Communication',
    issuer: 'HP Life',
    year: '2023',
  },
  {
    name: 'Various LinkedIn Learning Certificates',
    issuer: 'LinkedIn Learning',
    year: '2023',
  },
]

const languages = [
  { name: 'English', proficiency: 'Native' },
  { name: 'Luganda', proficiency: 'Native' },
  { name: 'Swahili', proficiency: 'Conversational' },
]

export default function Education() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Education & Certifications</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            My academic background and professional certifications.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">Education</h3>
              <div className="mt-6 space-y-4">
                {education.map((item) => (
                  <div key={item.degree} className="flex items-center gap-x-4">
                    <div className="flex-none rounded-full bg-emerald-100 p-2 text-emerald-700">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-5.494-5.494H17.494" /></svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{item.degree}</p>
                      <p className="text-gray-600">{item.institution}, {item.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">Certifications</h3>
              <div className="mt-6 space-y-4">
                {certifications.map((item) => (
                  <div key={item.name} className="flex items-center gap-x-4">
                    <div className="flex-none rounded-full bg-emerald-100 p-2 text-emerald-700">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{item.name}</p>
                      <p className="text-gray-600">{item.issuer}, {item.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">Languages</h3>
              <div className="mt-6 space-y-4">
                {languages.map((item) => (
                  <div key={item.name} className="flex items-center gap-x-4">
                    <div className="flex-none rounded-full bg-emerald-100 p-2 text-emerald-700">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12a9 9 0 00-9 9m9-9a9 9 0 019 9" /></svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{item.name}</p>
                      <p className="text-gray-600">{item.proficiency}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
