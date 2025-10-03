import {createRoot} from 'react-dom/client';
const root = createRoot(document.getElementById('root'))

function Jsxcard(){
  return(
  <div>
  <div>
  <h1>React Rules</h1><hr />
  </div>
  <div id = "box">
    <div id='bb1'><div id = "r1">
      <img src= "/public/r.png"/>
      <h3 id = "h">Rules Of JSX</h3></div>
      
        <ul className='r2'>
        <li>Must have enclose JSX in a Root Element</li>
        <li>Close the Tags Properly</li>
        <li>use className for CSS class, as class is reserved word in JS</li>
        <li>use camelCase for attributes</li>
        <li>use flower braces for JS</li>
      </ul>
      </div>
    
  </div>
  </div>);
}
root.render(<Jsxcard/>)