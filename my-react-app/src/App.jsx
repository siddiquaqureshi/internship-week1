import Welcome from './components/welcome';
import Card from './components/Card';
import Profile from './components/Profile';
import Counter from './components/Counter';
import Clock from './components/Clock';
/*import JsxPractice from './practice/JsxPractice';*/

function App() 
{
  return (
    <div>
      <Welcome/>
      <Card title="Card One" description="This is my first prop-based component"/>
      <br>
      </br>
      <Card title="Card two" description="this is my second prop-based component"/>
      <br>
      </br>
      <Profile name="Alice" role="UI Desginer" bio="loves gradients"/> 
      <Profile name="Bob" role="Backend Engineer" bio="Powered entirely by black coffee." />
      <Profile name="Charlie" role="Product Manager" bio="Let's sync up on this tomorrow." />
      <Counter />
      <Clock />
      {/* <JsxPractice/> */}
     </div>
   
  );
}

export default App;