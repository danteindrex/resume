'use client'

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

export default function Skills() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Skills</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            A summary of my technical skills.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
            {Object.entries(skills).map(([category, skills]) => (
              <div key={category} className="flex flex-col">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  {category}
                </dt>
                <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <li key={skill} className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
