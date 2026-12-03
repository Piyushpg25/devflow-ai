
import { useState } from 'react';


function Greetings({ name }) {
  return <p>Hello, {name}!</p>;
}

const projects = [
  {
    id: 1,
    name: 'DevFlow AI',
    status: 'In Progress'
  },
  {
    id: 2,
    name: 'Portfolio Website',
    status: 'Completed'
  },
  {
    id: 3,
    name: 'Chat Application',
    status: 'Pending'
  },
  {
    id: 4,
    name: 'AI Dashboard',
    status: 'In Progress'
  }
];

// ProjectCard component
function ProjectCard({ name, status }) {

  const statusColors = {
    'Completed': 'bg-green-500/20 text-green-400',
    'In Progress': 'bg-yellow-500/20 text-yellow-400',
    'Pending': 'bg-gray-500/20 text-gray-400'
  };

  return (
    <div className="bg-gray-900 p-5 rounded-xl border border-gray-700 hover:border-blue-500 transition">
      <h3 className="text-xl font-semibold text-white mb-4">
        {name}
      </h3>

      <p className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${statusColors[status] ?? 'bg-gray-500/20 text-gray-400'}`}>
        {status}
      </p>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">

      <h1 className="text-3xl font-bold text-blue-500 mb-4">
        DevFlow AI
      </h1>

      <Greetings name="Piyush" />
      <Greetings name="Bruce" />

      <button
        className="bg-blue-600 px-4 py-2 rounded-lg mr-2"
        onClick={() => setCount(prevCount => prevCount + 1)}
      >
        Click me!
      </button>

      <button
        className="bg-gray-700 px-4 py-2 rounded-lg"
        onClick={() => setCount(0)}
      >
        Reset
      </button>

      <p className="my-4">Clicked {count} times</p>

      <h2 className="text-2xl font-bold mb-5">
        My Projects
      </h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {projects.map(project => (
          <ProjectCard
            key={project.id}
            name={project.name}
            status={project.status}
          />
        ))}

      </div>
    </div>
  );
}

export default App;
