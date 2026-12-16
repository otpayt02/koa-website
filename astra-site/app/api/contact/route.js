// submitContactMessage is reserved for a future Server Action.
export async function POST(request){
  const reply=(message,status)=>Response.json({sent:false,message},{status,headers:{'Cache-Control':'no-store'}})
  try{
    const data=await request.formData()
    const valid=Object.entries({name:120,email:254,subject:180,message:5000}).every(([key,max])=>{
      const value=data.get(key)
      return data.getAll(key).length===1 && typeof value==='string' && value.trim() && value.length<=max
    })
    if(!valid || data.getAll('website').some(value=>value!=='') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get('email').trim()))
      return reply('Please check your name, email, subject and message. Nothing was sent.',400)
    return reply('This form is not yet connected — your message has not been sent. Please email op@koamerica.org instead.',503)
  }catch{
    return reply('Invalid form. Nothing was sent.',400)
  }
}
