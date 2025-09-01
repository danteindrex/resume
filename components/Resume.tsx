'use client'

import { PERSONAL_INFO, AVAILABILITY } from '@/lib/constants'
import { FALLBACK_REPOSITORIES } from '@/lib/github'

const skills = {
  'AI & Machine Learning': [
    'PyTorch', 'TensorFlow', 'LangChain', 'CrewAI', 'Scikit-learn', 'Hugging Face',
  ],
  'Backend Development': [
    'Python', 'FastAPI', 'Node.js', 'Express', 'Django', 'PostgreSQL', 'MongoDB',
  ],
  'Frontend Development': [
    'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Three.js',
  ],
  'Cloud & DevOps': [
    'Docker', 'Kubernetes', 'AWS', 'GCP', 'Vercel', 'CI/CD',
  ],
}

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

export default function Resume() {
  return (
    <div className="bg-white p-8 text-gray-900">
      <div className="text-center">
        <h1 className="text-4xl font-bold">{PERSONAL_INFO.name}</h1>
        <p className="text-lg">{PERSONAL_INFO.title}</p>
        <p className="text-sm text-gray-600">
          {PERSONAL_INFO.location.address}, {PERSONAL_INFO.location.city}, {PERSONAL_INFO.location.country} | {
            PERSONAL_INFO.contact.email
          } | {PERSONAL_INFO.contact.phone} | github.com/{PERSONAL_INFO.contact.github}
        </p>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold border-b-2 border-emerald-500 pb-2">Summary</h2>
        <p className="mt-4 text-base">{PERSONAL_INFO.summary}</p>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold border-b-2 border-emerald-500 pb-2">Skills</h2>
        <div className="mt-4">
          {Object.entries(skills).map(([category, skills]) => (
            <div key={category} className="mb-4">
              <h3 className="text-lg font-semibold">{category}</h3>
              <ul className="flex flex-wrap gap-2 mt-2">
                {skills.map((skill) => (
                  <li key={skill} className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold border-b-2 border-emerald-500 pb-2">Experience</h2>
        <div className="mt-4 space-y-4">
          {experience.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-gray-600">{item.date}</p>
              </div>
              <p className="text-gray-600">{item.company}</p>
              <p className="mt-2 text-base">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold border-b-2 border-emerald-500 pb-2">Projects</h2>
        <div className="mt-4 space-y-4">
          {FALLBACK_REPOSITORIES.map((project) => (
            <div key={project.id}>
              <h3 className="text-lg font-semibold">{project.name}</h3>
              <p className="mt-1 text-base">{project.description}</p>
              <a href={project.html_url} className="text-sm text-emerald-600 hover:underline">
                {project.html_url}
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold border-b-2 border-emerald-500 pb-2">Education</h2>
        <div className="mt-4">
          {education.map((item) => (
            <div key={item.degree}>
              <h3 className="text-lg font-semibold">{item.degree}</h3>
              <p className="text-gray-600">{item.institution}, {item.year}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold border-b-2 border-emerald-500 pb-2">Certifications</h2>
        <div className="mt-4 space-y-2">
          {certifications.map((item) => (
            <div key={item.name}>
              <p className="font-semibold">{item.name} - {item.issuer}, {item.year}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
