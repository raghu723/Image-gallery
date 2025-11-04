import {  useEffect, useState } from 'react'
import axios from 'axios';
import Card from './components/Card'; 
import './App.css'

function App() {

      
     const [userData,setUserData]= useState ([]);

     const[index,Setindex]=useState(1);


     const getData= async()=>{

        const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
        
        console.log(response);
        setUserData(response.data)
     }

     useEffect(function(){
      getData()
     },[index])

      let printUserData=  <h1 className='text-white  font-black absolute top-1/2 left-1/2'>Loading.....</h1>;

      if(userData.length>0){
         printUserData=userData.map(function(elem,idx){
            
           return <div key={idx}>
              <Card elem={elem}/>
           </div>

         })
      }

      return(
 
          <div className='bg-black overflow-auto p-4 '>

            
           <div className='  p-3 mt-5 flex  flex-wrap gap-4'>
            
             {printUserData}
            </div>  
          <div className='flex justify-center gap-4'>
            <button style={{opacity:index==1?0.6:1}}
             onClick={()=>{
                if(index>1){
                  Setindex(index-1);
                  setUserData([])
                }

             }}
            className='bg-amber-200 py-0.5 px-3 rounded content-evenly  font-bold' >Prev</button>
            <h1 className='text-white'>Page {index}</h1>
            <button
             onClick={()=>{
                Setindex(index+1)
                 setUserData([])
             }}
            className='bg-amber-200 py-0.5 px-3 rounded content-evenly  font-bold' >Next</button>
          </div>
          </div>
          


      );
     

  

  }


export default App
