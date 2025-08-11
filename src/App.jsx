import './App.css';
import { ribbonComponents } from './components/ribbonComponents';
// import { RibbonLoader } from './RibbonLoader';

const App = () => {
  return (
    <div className="content">
      {/* Lazy */}
      {/* <RibbonLoader componentKey="Home" /> */}

      {/* Not Lazy */}
      {ribbonComponents['HOME']}
    </div>
  );
};

export default App;
