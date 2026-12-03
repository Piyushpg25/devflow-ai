
import { useState } from 'react';
import './App.css';

function Greetings({ name }) {
  return <p>Hello, {name}!</p>;
}

// Projects array
let projects = [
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
  return (
    <div className="project-card">
      <h3>{name}</h3>
      <p>{status}</p>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>DevFlow AI</h1>

      <Greetings name="Piyush" />
      <Greetings name="Bruce" />

      <button onClick={() => setCount(prevCount => prevCount + 1)}>
        Click me!
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>

      <p>Clicked {count} times</p>

      <h2>My Projects</h2>

      {projects.map(project => (
        <ProjectCard
          key={project.id}
          name={project.name}
          status={project.status}
        />
      ))}
    </>
  );
}

export default App;
