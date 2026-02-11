import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Editor from './components/Editor';

function App() {
  const [view, setView] = useState('dashboard'); // 'dashboard' | 'editor'

  const navigateToEditor = () => setView('editor');
  const navigateToDashboard = () => setView('dashboard');

  return (
    <Layout>
      {view === 'dashboard' ? (
        // Pass navigation prop to dashboard items if needed, or stick to a global context in a real app
        // For now, we'll just intercept clicks in Dashboard or pass a prop down
        <div onClick={(e) => {
          // Simple delegation for demo purposes if clicked on a ReplCard or Create button
          if (e.target.closest('button') || e.target.closest('.group')) {
            // In a real app, strict event handling. Here, just for the feel.
            // We will pass the handler explicitly to Dashboard to be cleaner.
          }
        }}>
          <DashboardWithNavigate onNavigate={navigateToEditor} />
        </div>
      ) : (
        <Editor onBack={navigateToDashboard} />
      )}
    </Layout>
  );
}

// Wrapper to pass props down easily for this demo
const DashboardWithNavigate = ({ onNavigate }) => {
  // We clone the Dashboard to attach the click handler to the "Create Repl" buttons or Cards
  // Actually, let's just modify Dashboard to accept an onOpenRepl prop
  return <Dashboard onOpenRepl={onNavigate} />;
};

export default App;
