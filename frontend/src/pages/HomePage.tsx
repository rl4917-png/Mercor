import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Connect AI Labs with Domain Experts
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A marketplace platform connecting OpenAI-type labs and AI startups with skilled
            domain experts including engineers, lawyers, bankers, doctors, and analysts.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/projects"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
            >
              Browse Projects
            </Link>
            <Link
              to="/signup"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition"
            >
              Join as Expert
            </Link>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Find Projects</h3>
            <p className="text-gray-600">
              Browse AI projects from leading labs and startups looking for domain expertise
              in model evaluation, data labeling, and training.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Get Evaluated</h3>
            <p className="text-gray-600">
              Complete screening tasks and trial projects to demonstrate your expertise and
              get matched with the right opportunities.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Work on AI</h3>
            <p className="text-gray-600">
              Review model outputs, rank and correct answers, create training examples, and
              help shape the future of AI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
