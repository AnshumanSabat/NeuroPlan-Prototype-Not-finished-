import './App.css';
import Home from './Home';
import ProjectForm from './projectForm';
import ProjectNav from './projectNav';
import { Routes, Route } from "react-router-dom";
import Projectsignin from './Projectsignin';
function App() {
  return (
    <>
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/planner" element={<ProjectForm />} />
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<Projectsignin/>} />
    </Routes>
    </>
  
  );
}

export default App;
