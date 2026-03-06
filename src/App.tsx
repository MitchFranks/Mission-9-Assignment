// This file mirrors the structure of your "bands" example:
// - data (from JSON instead of a const)
// - small components defined inline (Header, TeamCard, TeamList)
// - a top-level App that composes them together.

import './App.css';
import teamData from './CollegeBasketballTeams.json';

// TypeScript type describing one team from the JSON file
type Team = {
  tid: number;
  school: string;
  name: string;
  city: string;
  state: string;
};

// Type for the overall shape of the JSON file
type TeamDataFile = {
  teams: Team[];
};

// Tell TypeScript what structure to expect from the imported JSON file
const typedTeamData = teamData as TeamDataFile;

// ----- Small, in-file components -----

// Simple heading section at the top of the page
function Header() {
  return (
    <header className="header">
      <h1>NCAA Basketball Teams</h1>
      <p>
        Your complete guide to college basketball programs across the nation.
        Browse through all the teams, their mascots, and locations.
      </p>
    </header>
  );
}

// Card component that knows how to display a single team's information
function TeamCard({ school, name, city, state }: Team) {
  return (
    <div className="team-card">
      <h2 className="team-school">{school}</h2>
      <p className="team-mascot">{name || 'N/A'}</p>
      <p className="team-location">
        {city}, {state}
      </p>
    </div>
  );
}

// Component that loops over all teams and renders a TeamCard for each one
function TeamList() {
  return (
    <div className="team-list">
      {typedTeamData.teams.map((team) => (
        // Spread each team object into TeamCard, like you did with <Band {...singleBand} />
        <TeamCard key={team.tid} {...team} />
      ))}
    </div>
  );
}

// ----- Top-level App component -----

// App composes the header and the list, just like your bands example
function App() {
  return (
    <div className="app">
      <Header />
      <TeamList />
    </div>
  );
}

export default App;

