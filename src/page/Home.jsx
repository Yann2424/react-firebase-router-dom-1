import { useContext } from "react";
import { Usercontext } from "../Context/useContext";


export default function Home() {

  const {currentUser} = useContext(Usercontext)

  return (
    <div className="w-full flex justify-between items-center py-3 my-6 px-20">
      <h1 className="text-4xl  text-slate-50">
        {currentUser ? 'Welcome buddy' : 'Hi, Sign Up or Sign In'}
      </h1>
    </div>
  );
}
