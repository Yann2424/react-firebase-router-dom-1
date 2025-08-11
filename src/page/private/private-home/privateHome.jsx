import giphy from './giphy.gif'

export default function PrivateHome (){


    return(
        <>
            <h1 className='flex mb-4 '>
                Home Sweet Private Home
            </h1>
            <img src={giphy} alt="chat"  className='flex justify-center items-center ml-3 w'/>
        </>
    )
}