import logo from './logo.svg';
import './App.css';
import { useState, useEffect  } from 'react';
const API_URL = `${process.env.REACT_APP_API_URI}${process.env.REACT_APP_API_PORT}`
const App = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/api/test`)
        if (!response.ok) throw new Error(`What were you thinking ? You should be ashamed of yourself`)
        const result = response.json()
        setData(result)
       } catch (err) {
        setError(err.message)
      } finally {
      setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <div>Loading ... </div>
  if (error) return <div>Error: {error}</div>
  return <div>{data.message}</div>
}

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

export default App;
