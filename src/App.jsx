import Navbar from './components/Navbar.jsx';
import WelcomeSection from './components/WelcomeSection.jsx';
import LearningCard from './components/LearningCard.jsx';
import ProgressSection from './components/ProgressSection.jsx';
import Footer from './components/Footer.jsx';

const learningPaths = [
  {
    icon: '⌘',
    label: 'AUTOMATION',
    title: 'GitHub Actions',
    description: 'Learn CI/CD automation and build workflows that ship your code with confidence.',
    color: 'violet',
    progress: 68,
    lessons: '8 of 12 lessons',
  },
  {
    icon: '◈',
    label: 'CONTAINERS',
    title: 'Docker',
    description: 'Learn containerization, create portable environments, and simplify deployments.',
    color: 'cyan',
    progress: 42,
    lessons: '5 of 12 lessons',
  },
  {
    icon: '☁',
    label: 'CLOUD',
    title: 'AWS Cloud',
    description: 'Learn cloud deployment fundamentals and bring your applications to the cloud.',
    color: 'orange',
    progress: 25,
    lessons: '3 of 12 lessons',
  },
];

export default function App() {
  const exploreLearning = () => window.alert('Your next DevOps lesson is waiting. Keep learning!');

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <WelcomeSection onExplore={exploreLearning} />
        <section className="paths-section" aria-labelledby="paths-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR TOOLKIT</p>
              <h2 id="paths-title">Learning paths</h2>
            </div>
            <span className="section-note">Pick up where you left off</span>
          </div>
          <div className="learning-grid">
            {learningPaths.map((path) => <LearningCard key={path.title} {...path} />)}
          </div>
        </section>
        <ProgressSection />
      </main>
      <Footer />
    </div>
  );
}
