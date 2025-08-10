// import { useEffect, useState } from 'react';
import MyComponent from "./component";
function App() {
  // const [message, setMessage] = useState('');

  // useEffect(() => {
  //   fetch('http://127.0.0.1:8000/api/hello/')
  //     .then(res => res.json())
  //     .then(data => setMessage(data.message));
  // }, []);


  // return <h1>{message}</h1>;
  return <MyComponent/>;
}

export default App;
