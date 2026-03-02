import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Plus, Trash2, Edit2, LogOut, Layout, Briefcase, Code, Folder, RefreshCw } from 'lucide-react';
import { useFirestore } from '../hooks/useFirestore';
import { Project, Role, Expertise } from '../types';
import { cn } from '../lib/utils';
import { collection, getDocs, deleteDoc, doc, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'roles' | 'expertise' | 'projects'>('projects');
  const [isResetting, setIsResetting] = useState(false);
  
  const { data: projects, addItem: addProject, removeItem: removeProject, refresh: refreshProjects } = useFirestore<Project>('projects');
  const { data: roles, addItem: addRole, removeItem: removeRole, refresh: refreshRoles } = useFirestore<Role>('roles');
  const { data: expertise, addItem: addExpertise, removeItem: removeExpertise, refresh: refreshExpertise } = useFirestore<Expertise>('expertise');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<any>({});

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  const handleResetData = async () => {
    if (!confirm('This will delete all current data and restore default physics portfolio content. Continue?')) return;
    
    setIsResetting(true);
    try {
      // Delete all
      const collections = ['projects', 'roles', 'expertise'];
      for (const colName of collections) {
        const snap = await getDocs(collection(db, colName));
        for (const d of snap.docs) {
          await deleteDoc(doc(db, colName, d.id));
        }
      }

      // Add defaults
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

      refreshProjects();
      refreshRoles();
      refreshExpertise();
      alert('Data reset successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to reset data');
    } finally {
      setIsResetting(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'projects') await addProject(formData);
    if (activeTab === 'roles') await addRole(formData);
    if (activeTab === 'expertise') await addExpertise(formData);
    setIsModalOpen(false);
    setFormData({});
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex">
      {/* Sidebar */}
      <div className="w-64 glass border-r border-black/5 p-8 flex flex-col gap-12">
        <div className="font-serif italic text-2xl font-bold">MKA.</div>
        
        <nav className="flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('projects')}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              activeTab === 'projects' ? "bg-black text-white" : "hover:bg-black/5"
            )}
          >
            <Folder size={18} />
            Projects
          </button>
          <button 
            onClick={() => setActiveTab('roles')}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              activeTab === 'roles' ? "bg-black text-white" : "hover:bg-black/5"
            )}
          >
            <Briefcase size={18} />
            Roles
          </button>
          <button 
            onClick={() => setActiveTab('expertise')}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              activeTab === 'expertise' ? "bg-black text-white" : "hover:bg-black/5"
            )}
          >
            <Code size={18} />
            Expertise
          </button>
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-12 overflow-y-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-serif italic capitalize">{activeTab}</h1>
            <p className="text-sm opacity-40 font-mono uppercase tracking-widest mt-2">Manage your portfolio content</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={handleResetData}
              disabled={isResetting}
              className="flex items-center gap-2 border border-black/10 px-6 py-3 rounded-full font-medium hover:bg-black/5 transition-all disabled:opacity-50"
            >
              <RefreshCw size={18} className={cn(isResetting && "animate-spin")} />
              Reset to Defaults
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-black/80 transition-all"
            >
              <Plus size={18} />
              Add New
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {activeTab === 'projects' && projects.map(p => (
            <div key={p.id} className="glass p-6 rounded-3xl flex items-center justify-between">
              <div className="flex items-center gap-6">
                <img src={p.imageUrl} className="w-16 h-16 rounded-xl object-cover" />
                <div>
                  <h3 className="font-medium">{p.title}</h3>
                  <p className="text-xs opacity-40">{p.category}</p>
                </div>
              </div>
              <button onClick={() => removeProject(p.id!)} className="p-3 text-red-500 hover:bg-red-50 rounded-full transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          ))}

          {activeTab === 'roles' && roles.map(r => (
            <div key={r.id} className="glass p-6 rounded-3xl flex items-center justify-between">
              <div>
                <h3 className="font-medium">{r.title}</h3>
                <p className="text-xs opacity-40">{r.company} • {r.period}</p>
              </div>
              <button onClick={() => removeRole(r.id!)} className="p-3 text-red-500 hover:bg-red-50 rounded-full transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          ))}

          {activeTab === 'expertise' && expertise.map(e => (
            <div key={e.id} className="glass p-6 rounded-3xl flex items-center justify-between">
              <div>
                <h3 className="font-medium">{e.title}</h3>
                <p className="text-xs opacity-40">{e.icon}</p>
              </div>
              <button onClick={() => removeExpertise(e.id!)} className="p-3 text-red-500 hover:bg-red-50 rounded-full transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm p-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl w-full glass p-12 rounded-[40px] shadow-2xl"
          >
            <h2 className="text-2xl font-serif italic mb-8">Add {activeTab}</h2>
            <form onSubmit={handleAdd} className="space-y-6">
              {activeTab === 'projects' && (
                <>
                  <input placeholder="Title" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, title: e.target.value})} />
                  <input placeholder="Category" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, category: e.target.value})} />
                  <input placeholder="Image URL" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
                  <textarea placeholder="Description" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, description: e.target.value})} />
                </>
              )}
              {activeTab === 'roles' && (
                <>
                  <input placeholder="Title" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, title: e.target.value})} />
                  <input placeholder="Company" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, company: e.target.value})} />
                  <input placeholder="Period" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, period: e.target.value})} />
                  <textarea placeholder="Description" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, description: e.target.value})} />
                </>
              )}
              {activeTab === 'expertise' && (
                <>
                  <input placeholder="Title" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, title: e.target.value})} />
                  <input placeholder="Icon (Lucide name)" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, icon: e.target.value})} />
                  <textarea placeholder="Description" className="w-full bg-transparent border-b border-black/10 py-2 outline-none" onChange={e => setFormData({...formData, description: e.target.value})} />
                </>
              )}
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 rounded-full border border-black/10 font-medium">Cancel</button>
                <button type="submit" className="flex-1 py-4 rounded-full bg-black text-white font-medium">Save</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
