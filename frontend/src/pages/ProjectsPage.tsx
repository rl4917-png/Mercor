import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

interface Project {
  id: string;
  title: string;
  description: string;
  expertise: string[];
  duration: string;
  budget?: string;
  createdAt: string;
  client: {
    companyName: string;
  };
  _count: {
    applications: number;
  };
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchProjects();
  }, [filter]);

  const fetchProjects = async () => {
    try {
      const params = filter ? { expertise: filter } : {};
      const response = await axios.get('/api/projects', { params });
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const allExpertise = Array.from(
    new Set(projects.flatMap((p) => p.expertise))
  ).sort();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-gray-600">Loading projects...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Browse Projects</h1>
        <p className="text-gray-600 mb-6">
          Find AI projects that match your expertise and start contributing to cutting-edge AI development.
        </p>

        <div className="flex items-center space-x-4">
          <label htmlFor="expertise-filter" className="text-sm font-medium text-gray-700">
            Filter by expertise:
          </label>
          <select
            id="expertise-filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All</option>
            {allExpertise.map((exp) => (
              <option key={exp} value={exp}>
                {exp}
              </option>
            ))}
          </select>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No projects available at the moment.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="block bg-white rounded-lg shadow-md hover:shadow-lg transition p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
              <p className="text-sm text-gray-500 mb-3">{project.client.companyName}</p>
              <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>

              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {project.expertise.map((exp) => (
                    <span
                      key={exp}
                      className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
                    >
                      {exp}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{project.duration}</span>
                <span>{project._count.applications} applicants</span>
              </div>

              {project.budget && (
                <div className="mt-2 text-sm font-semibold text-green-600">
                  {project.budget}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
