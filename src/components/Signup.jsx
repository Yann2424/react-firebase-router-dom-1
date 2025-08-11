import { useContext,useRef,useState } from "react"
import { Usercontext } from "../Context/useContext"
import { useNavigate } from "react-router-dom"


export default function Signup(){

    const {modalState,toogleModals,signUp} = useContext(Usercontext)
   
    const [validation,setValidation] = useState('')

  const navigate = useNavigate()

    const inputs =  useRef([])
    const addInputs = el =>{
      if(el && !inputs.current.includes(el)){
        inputs.current.push(el)
      }
    }
    const formRef = useRef()
    const handleSubmit = async (e)=>{
      e.preventDefault()
      if((inputs.current[1].value.length || inputs.current[2].value
        .length) < 6){
          setValidation('6 charactere min')
          return;
        } else if(inputs.current[1].value !== inputs.current[2].value){
          setValidation('password do not match')
          return
        }
        try{
          const cred = await signUp(
            inputs.current[0].value,
            inputs.current[1].value
          )
          formRef.current.reset()
          setValidation('')
          toogleModals('close')
          navigate('/private/private-home')

        }catch(err){
          if(err.code === 'auth/invalid-email'){
            setValidation('Email format invalid')
          } else if(err.code === 'auth/email-already-in-use'){
            setValidation('Email already used')
          }
        }
      
    }
    
    const closeModal = ()=>{
      setValidation('')
      toogleModals('close')
    }
    
    return(
        <>
    {modalState.signUpModal && (
            <div  className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
            <div onClick={()=> toogleModals('close')}>
            </div>
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-6">       
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Se connecter</h2>
          <button
          onClick={closeModal}
            className="text-gray-700 hover:text-red-500 transition bg-transparent"
          >
            ✕
          </button>
        </div>

       
        <form className="space-y-4" ref={formRef} onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-slate-900"
              type="email"
              ref={addInputs}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
             Password
            </label>
            <input
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400  text-slate-900"
              type="password"
              ref={addInputs}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
             Reapeat Password
            </label>
            <input
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400  text-slate-900"
              type="password"
              ref={addInputs}
            />
            <p className="text-red-500 mt-1">{validation}</p>
          </div>
       
          <div className="flex gap-3 mt-6 justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-600 transition"
              >
              Submit
            </button>
            <button
              onClick={closeModal}
              type="button"
              className="px-4 py-2 rounded-lg bg-red-700 hover:bg-red-600 transition"
              >
              Annuler
            </button>
            </div>  
        </form>
      </div>
    </div>
    )}
    </>
    )
}