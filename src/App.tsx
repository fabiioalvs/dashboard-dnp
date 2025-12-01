import Dashboard from '@/components/Dashboard';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ThemeProvider } from '@/hooks/useTheme';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <ThemeToggle />
        <Dashboard />
      </div>
    </ThemeProvider>
  );
}

export default App;
