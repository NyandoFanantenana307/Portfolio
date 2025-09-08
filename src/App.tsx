
import Navigation from './components/Navigation';
import Acceuil from './components/Acceuil';
import Projet from './components/Projet';
import Products from './components/Products';
import Apropos from './components/Apropos';
import { Projector } from 'lucide-react';


function App() {
  return (
    <div className="min-h-screen bg-red">
      <Navigation />
      <Acceuil />
      <Apropos />
      <Projet />
      <Products />
    </div>
  );
}

export default App;


