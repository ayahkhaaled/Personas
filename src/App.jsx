import { PersonaProvider } from './context/PersonaContext';
import Header from './components/Header';
import PersonaList from './components/PersonaList';
import PersonaDetail from './components/PersonaDetail';
import PersonaForm from './components/PersonaForm';
import './App.css';

function App() {
  return (
    <PersonaProvider>
      <div className="app">
        <Header />
        <main className="main-layout">
          <PersonaList />
          <PersonaDetail />
        </main>
        <PersonaForm />
      </div>
    </PersonaProvider>
  );
}

export default App;
