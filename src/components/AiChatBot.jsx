import Particles from '../assets/Particles'
import React, { useEffect, useState } from 'react'

const AiChatBot = () => {

     const [input,setInput]=useState("");
    const[err,setErr]=useState("")
    const [isLoading,setIsLoading]=useState(false);

    const[response,setResponse]=useState()
    const submit=async ()=>{
        if(!input){
            setErr("please enter the value");
            return;

        }
        setIsLoading(true)
        setErr("");  
        setResponse("") ;
        try{
            const apiResponse=await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": "Bearer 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",
    "HTTP-Referer": "<YOUR_SITE_URL>", // Optional. Site URL for rankings on openrouter.ai.
    "X-Title": "<YOUR_SITE_NAME>", // Optional. Site title for rankings on openrouter.ai.
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    "model": "nousresearch/deephermes-3-llama-3-8b-preview:free",
    "messages": [
        {
        "role": "system",
        "content": "Act as a Physical Trainer, Reply concisely in under 100 words and stay strictly on topic about workouts."
      },
      {
        "role": "user",
        "content": input
      }
    ]
  })
});
const data=await apiResponse.json();
console.log(data);

const content=data.choices?.[0]?.message?.content || 'no response received';
console.log(content);
setResponse(content);
  }
        catch(error){
            console.log(error);
            
        } 
        finally{
            setIsLoading(false)
        }
    }


   
  return (
   
         <>
      <div className='w-full h-screen  bg-black relative justify-center items-center'>
    <div className='w-full h-screen relative' >
    <Particles
      particleColors={['#ffffff', '#ffffff']}
      particleCount={600}
      particleSpread={10}
      speed={0.1}
      particleBaseSize={150}
      moveParticlesOnHover={true}
      alphaParticles={false}
      disableRotation={false}
  
    />
    
  
  </div>
  <div className='absolute inset-0 flex flex-col justify-center items-center pointer-events-none' style={{}}> <div className='pointer-events-auto'>
    
    
 <div >
   
  <div className='row'>
    <div className="col"></div>
    <div className='col-10 card shadow p-4 ' style={{backgroundColor: "rgba(255, 255, 255, 0)"}}>
      <div className='card-body '>
         <h2 className=' card-title text-white text-center mb-4 fw-bolder ' style={{fontSize:"3rem"}}>Fitness Coach</h2>
        

        <div className='input-group mb-3'>
          <input 
            onChange={(e) => setInput(e.target.value)}
            type="text" 
            value={input}
            className='form-control form-control-lg'
            placeholder='Ask your workout question...'
          />
          <button 
            onClick={submit} 
            disabled={isLoading}
            className='btn btn-primary btn-lg'
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2">

                </span>
                Loading...
              </>
            ) : 'Ask Coach'}
          </button>
        </div>

        {err && (
          <div className='alert alert-danger alert-dismissible fade show' role='alert'>
            {err}
          </div>
        )}
        

        {response && (
          <div className='card mt-4'>
            <div className='card-header bg-primary text-white' >
              <strong>AI Coach's Response:</strong>
            </div>
            <div className='card-body'>
              <p className='card-text'>{response}</p>
            </div>
          </div>
        )}
      </div>
    </div>
    <div className="col"></div>

  </div>
</div>

    </div></div>
  
      </div>

    </>
    
  )
}

export default AiChatBot;