
import './App.css'
import ScoreCount from './Components/ScoreCount'

function App() {

  const bangladeshTeamsPlayers =[
    {
      name : 'Miraz',
      age:30,
      hometown:'khulna',
      salary : 10000
    },
    {
      name : 'Taskin',
      age:31,
      hometown:'Dhaka',
      salary : 10000
    },
    {
      name : 'Tamim',
      age:32,
      hometown:'khulna',
      salary : 10000
    },
    {
      name : 'Sakib al hasan',
      age:25,
      hometown:'Magura',
      salary : 10000
    },
    {
      name : 'Mustafijur Rahman',
      age:30,
      hometown:'Barishal',
      salary : 10000
    },
    {
      name : 'Najmul Hossain Santo',
      age:36,
      hometown:'Dhaka',
      salary : 10000
    },
    {
      name : 'Tawhid Hridoy',
      age:30,
      hometown:'khulna',
      salary : 10000
    },
    {
      name : 'Tanzid',
      age:30,
      hometown:'Dhaka',
      salary : 10000
    }
  ]

  return (
    <>
   <div className='p-3 grid grid-cols-3'>
     {
      bangladeshTeamsPlayers.map((criketer, index) =>{
           return <BangladeshCriket 
           key={index}
            criketer={criketer} ></BangladeshCriket>
      }
     
      )
     }
   </div>
   <ScoreCount></ScoreCount>
    </>
  )
}



export default App

function BangladeshCriket({criketer}){
  const {name , age , homeTown , salary} = criketer;
  return (
    <>
  <div className='bg-amber-300 w-[300px] p-3 my-5 rounded-xl'>
    <h1 className='text-2xl font-bold'>Criketer Name : {name}</h1>
    <p>Age : {age}</p>
    <p>Hometown : {homeTown} </p>
    <p>Salary : {salary} </p>
  </div>

    </>
  )
}
