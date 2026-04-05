import './App.css';
import Home from './Home';
import ProjectForm from './projectForm';
import ProjectNav from './projectNav';
import { Routes, Route } from "react-router-dom";
import { Projectsignin, Signin, ForgotPassword} from "./Projectsignin";
import Aboutus from './About';
function App() {
  return (
    <>
    <ProjectNav/>
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/planner" element={<ProjectForm />} />
      <Route path="/signup" element={<Projectsignin/>} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/aboutus" element={<Aboutus />} />
    </Routes>
    </>
  
  );
}

export default App;
