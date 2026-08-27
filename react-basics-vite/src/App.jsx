import './App.css';
import Heading from "./components/Heading";
import Main from './components/Main';
import Sidebar from './components/Sidebar';
import logo from './assets/logo.svg';

function Logo(props)
{
   const SiteLogo = <img src={logo} alt="logo"/>
   return SiteLogo;
}

function App() {
  return (
    <div>
      <h1>Hello Sweta 👋</h1>
      <h2>Welcome to React!</h2>
      <p>This is my first React application.</p>
      <Heading name="sweta" color="purple" />
      <Main greet="Howdy"/>
      <Sidebar greet="Howdy"/>
      <Logo />
    </div>
  );
}

export default App;