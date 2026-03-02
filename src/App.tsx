import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from './firebase';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  return isLoggedIn ? <>{children}</> : <Navigate to="/login" />;
};

export default function App() {
  // Seed initial data if empty
  useEffect(() => {
    const seedData = async () => {
      const projectsSnap = await getDocs(collection(db, 'projects'));
      if (projectsSnap.empty) {
        await addDoc(collection(db, 'projects'), {
          title: "Quantum Simulation Engine",
          description: "Developed a high-performance computational model to simulate quantum entanglement in many-body systems using Python and NumPy. Achieved 40% faster computation compared to baseline models.",
          imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop",
          category: "Computational Physics",
          link: "#"
        });
        await addDoc(collection(db, 'projects'), {
          title: "IoT Environmental Monitor",
          description: "Designed a real-time environmental monitoring system for ITB's Physics Lab using ESP32 and various sensors. Integrated with a custom dashboard for data visualization and anomaly detection.",
          imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
          category: "Instrumentation",
          link: "#"
        });
        await addDoc(collection(db, 'projects'), {
          title: "Particle Track Reconstruction",
          description: "Implemented machine learning algorithms to reconstruct particle trajectories from simulated detector data. Optimized for high-density collision environments typical of CERN experiments.",
          imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2070&auto=format&fit=crop",
          category: "Data Science",
          link: "#"
        });
      }

      const rolesSnap = await getDocs(collection(db, 'roles'));
      if (rolesSnap.empty) {
        await addDoc(collection(db, 'roles'), {
          title: "Research Intern",
          company: "CERN - European Organization for Nuclear Research",
          period: "2025 - Present",
          description: "Collaborating with the CMS experiment team to analyze particle collision data. Developing C++ and Python scripts for data filtering and statistical validation of Higgs Boson decay channels."
        });
        await addDoc(collection(db, 'roles'), {
          title: "Physics Undergraduate",
          company: "Institut Teknologi Bandung",
          period: "2022 - 2026",
          description: "Maintaining a 3.9/4.0 GPA with a focus on Theoretical Physics. Active member of the Physics Student Union (HIMAFI) and lead organizer for the 2024 Physics Competition."
        });
        await addDoc(collection(db, 'roles'), {
          title: "Technical Consultant",
          company: "Quantum Solutions Ltd.",
          period: "2023 - Present",
          description: "Providing mathematical modeling and simulation services for industrial engineering firms. Specialized in heat transfer analysis and structural mechanics using COMSOL Multiphysics."
        });
        await addDoc(collection(db, 'roles'), {
          title: "Laboratory Assistant",
          company: "Basic Physics Lab, ITB",
          period: "2023 - 2024",
          description: "Supervised weekly laboratory sessions for over 100 first-year students. Graded reports and provided technical guidance on experimental setups and error analysis."
        });
      }

      const expertiseSnap = await getDocs(collection(db, 'expertise'));
      if (expertiseSnap.empty) {
        await addDoc(collection(db, 'expertise'), {
          title: "Computational Modeling",
          description: "Proficient in numerical methods, Monte Carlo simulations, and finite element analysis. Experienced with Python, C++, and MATLAB for scientific computing.",
          icon: "Cpu"
        });
        await addDoc(collection(db, 'expertise'), {
          title: "Instrumentation & IoT",
          description: "Designing and building precision measurement systems using Arduino, ESP32, and LabVIEW. Skilled in circuit design and sensor integration.",
          icon: "Settings"
        });
        await addDoc(collection(db, 'expertise'), {
          title: "Scientific Data Analysis",
          description: "Advanced statistical analysis of experimental data. Expert in using ROOT, Pandas, and Scipy for large-scale data processing and visualization.",
          icon: "BarChart3"
        });
        await addDoc(collection(db, 'expertise'), {
          title: "Quantum Mechanics",
          description: "Deep theoretical understanding of quantum systems, including wave-particle duality, uncertainty principles, and quantum computing fundamentals.",
          icon: "Zap"
        });
      }
    };
    seedData();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}
