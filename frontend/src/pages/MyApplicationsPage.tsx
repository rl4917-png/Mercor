import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

interface Application {
  id: string;
  coverLetter: string;
  status: string;
  createdAt: string;
  project: {
    id: string;
    title: string;
    description: string;
    client: {
      companyName: string;
    };
  };
}

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  REVIEWED: 'bg-blue-100 text-blue-800',
  ACCEPTED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
};

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await axios.get('/api/applications/my-applications');
      setApplications(response.data);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-gray-600">Loading your applications...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Applications</h1>

      {applications.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 mb-6">You haven't applied to any projects yet.</p>
          <Link
            to="/projects"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
          >
            Browse Projects
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {applications.map((application) => (
            <div key={application.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <Link
                    to={`/projects/${application.project.id}`}
                    className="text-xl font-bold text-gray-900 hover:text-blue-600"
                  >
                    {application.project.title}
                  </Link>
                  <p className="text-sm text-gray-500">
                    {application.project.client.companyName}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    statusColors[application.status]
                  }`}
                >
                  {application.status}
                </span>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">
                {application.project.description}
              </p>

              <div className="border-t pt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Your Cover Letter:</p>
                <p className="text-sm text-gray-600 line-clamp-3">
                  {application.coverLetter}
                </p>
              </div>

              <div className="mt-4 text-sm text-gray-500">
                Applied on {new Date(application.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
