import { useState, useEffect, FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

interface Project {
  id: string;
  title: string;
  description: string;
  requirements: string;
  expertise: string[];
  duration: string;
  budget?: string;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  client: {
    companyName: string;
    description?: string;
  };
  _count: {
    applications: number;
  };
}

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [hasApplied, setHasApplied] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchProject();
    if (user) {
      checkApplication();
    }
  }, [id, user]);

  const fetchProject = async () => {
    try {
      const response = await axios.get(`/api/projects/${id}`);
      setProject(response.data);
    } catch (error) {
      console.error('Failed to fetch project:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkApplication = async () => {
    try {
      const response = await axios.get(`/api/projects/${id}/check-application`);
      setHasApplied(response.data.hasApplied);
    } catch (error) {
      console.error('Failed to check application:', error);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      await axios.post('/api/applications', {
        projectId: id,
        coverLetter,
      });
      setSuccess(true);
      setHasApplied(true);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-gray-600">Loading project...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-gray-600">Project not found</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{project.title}</h1>
        <p className="text-lg text-gray-600 mb-2">{project.client.companyName}</p>
        {project.client.description && (
          <p className="text-sm text-gray-500 mb-6">{project.client.description}</p>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          {project.expertise.map((exp) => (
            <span
              key={exp}
              className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded"
            >
              {exp}
            </span>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <span className="text-sm text-gray-500">Duration:</span>
            <p className="font-semibold">{project.duration}</p>
          </div>
          {project.budget && (
            <div>
              <span className="text-sm text-gray-500">Budget:</span>
              <p className="font-semibold text-green-600">{project.budget}</p>
            </div>
          )}
          <div>
            <span className="text-sm text-gray-500">Applicants:</span>
            <p className="font-semibold">{project._count.applications}</p>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Description</h2>
          <p className="text-gray-700 whitespace-pre-line">{project.description}</p>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Requirements</h2>
          <p className="text-gray-700 whitespace-pre-line">{project.requirements}</p>
        </div>
      </div>

      {!user ? (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <p className="text-gray-700 mb-4">You need to sign in to apply for this project</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Sign In
          </button>
        </div>
      ) : hasApplied ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <p className="text-green-700 font-semibold">
            You have already applied to this project
          </p>
        </div>
      ) : success ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <p className="text-green-700 font-semibold mb-2">
            Application submitted successfully!
          </p>
          <p className="text-gray-600">
            The client will review your application and get back to you.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Apply for this Project</h2>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="coverLetter" className="block text-sm font-medium text-gray-700 mb-2">
                Cover Letter (minimum 50 characters) *
              </label>
              <textarea
                id="coverLetter"
                rows={8}
                required
                minLength={50}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Explain why you're a great fit for this project. Include relevant experience, skills, and what you can bring to the team..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              />
              <p className="text-sm text-gray-500 mt-1">
                {coverLetter.length} / 50 characters minimum
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting || coverLetter.length < 50}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
