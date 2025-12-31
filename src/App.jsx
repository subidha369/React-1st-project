import React from 'react'
import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';




function App() {
  const [color, setColor] = useState('bg-white-300')

  const redColor = () => {
    setColor('bg-red-700 text-white')
     toast.success('Successfully color change into red!', {
      position: 'top-center'})
       };
  const blueColor = () => {
    setColor('bg-blue-700 ')
    toast.success('Successfully color change into blue!', {
      position: 'top-center'})
  };
  const yellowColor = () => {
    setColor('bg-yellow-600 text-blue-500')
    toast.success('Successfully color change into yellow!', {
      position: 'top-center'})
  };
  const greenColor = () => {
    setColor('bg-green-700 text-white' )
    toast.success('Successfully color change into green!', {
      position: 'top-center'})
  };
  const purpleColor = () => {
    setColor('bg-purple-700 text-yellow-500')
    toast.success('Successfully color change into purple!', {
      position: 'top-center'})
  };
  const grayColor = () => {
    setColor('bg-gray-700 text-indigo-500')
    toast.success('Successfully color change into gray!', {
      position: 'top-center'})
  };


  return (
    <>
            <h1 className='text-3xl flex justify-center font-bold '>WELCOME TO MY COLOR SECTION</h1>
      <div className=' flex justify-center items-center '>
        <div className={` flex justify-center  items-center mt-20 h-82 w-96 shadow-xl/80 rounded-4xl ${color}`}>
        <h1 className='font-[Courgette] font-bold text-2xl'> "Life is All About Color"<br />:By Subidha Bhandari</h1>
        </div>
      </div>
      <div className='flex justify-around mt-10 text-white font-bold '>
        <button onClick={redColor} className='h-20 w-20 bg-red-600 rounded-full inset-ring-3 inset-ring-black inset-shadow-2xs'>red</button>
        <button onClick={blueColor} className='h-20 w-20 bg-blue-700 rounded-full border-3 border-black'>blue</button>
        <button onClick={yellowColor} className='h-20 w-20 bg-yellow-600 rounded-full border-3 border-black'>yellow</button>
        <button onClick={greenColor} className='h-20 w-20 bg-green-700 rounded-full border-3 border-black'>green</button>
        <button  onClick={purpleColor} className='h-20 w-20 bg-purple-700 rounded-full border-3 border-black'>purple</button>
        <button  onClick={grayColor} className='h-20 w-20 bg-gray-700 rounded-full border-3 border-black'>gray</button>

      </div>
      <Toaster />
    </>
    

  )
}

export default App



// // import { useState } from 'react';
// import toast, { Toaster } from 'react-hot-toast';



// function App() {
//   const [counter, setCounter] = useState(15)
//   const addCounter = () => {
//     if (counter)
//       toast.success('Successfully toasted!', {
//         position: 'left'

//       })
//     setCounter(counter + 1)
//     console.log("Counter value:", counter);
//   }
//   const removeCounter = () => {
//     setCounter(counter - 1)
//     console.log("Counter value:", counter);
//   }

//   return (
//     <>
//       <div className='h-screen justify-center items-center flex flex-col'>
//         <h2 className='text-3xl font-bold mb-3'>counter: {counter}</h2>
//         <div className='space-x-4'>
//           <button onClick={addCounter} className=' bg-blue-800 text-white text-lg py-2 px-2 rounded-lg'>Add Count{counter}</button>
//           <button onClick={removeCounter} className=' bg-red-800 text-white text-lg py-2 px-2 rounded-lg'>Remove Count{counter}</button>
//         </div>
//         <footer>
//           <h2 className='text-3xl font-bold mt-3'>footer: {counter}</h2>

//         </footer>
//       </div>
//       <Toaster />
//     </>
//   )
// }

// export default App

