import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState([]);
  const [searchValue, setSearchValue] = useState('');

  const url= "https://jsonplaceholder.typicode.com/posts"
  useEffect(()=>{
    async function fetchdata() {
      var res = await fetch(url);
      var data = await res.json();
      console.log(data);
      setData(data);
      setFilter(data);
    }
    fetchdata();
  },[]);
  function handlSearch(e){
    console.log(e.target.value);
    setSearchValue(e.target.value);
    var arrayFilter = data.filter((item)=>{
      return item.title.includes(e.target.value);
    });
    setFilter(arrayFilter);
  }
  return (
    <>
      <input type="text" value={searchValue} placeholder='search' onChange={handlSearch} />
      {
        data.map((item)=>{
          return <div key = {item.id}>
              <h2>{item.title}</h2>
              <h2>{item.body}</h2>
          </div>

        })
      }
    </>
  )
}

export default App
