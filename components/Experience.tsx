'use client'

const experience = [
  {
    company: 'Innovate Uganda',
    title: 'AI Developer',
    date: '2022 - Present',
    description: 'Led the development of AI-powered solutions for various clients, focusing on NLP and computer vision. Developed and deployed machine learning models in production environments.',
  },
  {
    company: 'Tech Solutions Ltd.',
    title: 'Software Engineer Intern',
    date: '2021 - 2022',
    description: 'Worked on the backend development of a web application using Python and Django. Gained experience with REST APIs and database management.',
  },
]

export default function Experience() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Experience</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            My professional journey.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <ol className="relative border-l border-gray-200">
            {experience.map((item, index) => (
              <li key={index} className="mb-10 ml-4">
                <div className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-emerald-500" />
                <time className="mb-1 text-sm font-normal leading-none text-gray-400">
                  {item.date}
                </time>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mb-4 text-base font-normal text-gray-500">{item.company}</p>
                <p className="text-base font-normal text-gray-500">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
