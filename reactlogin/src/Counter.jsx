import { useEffect, useState,useContext ,useRef} from "react";
import { dataContext } from "./Home";
function Counter(){
    const[count,setCount]=useState(0);

    let refCount=useRef(0);

    const data = useContext(dataContext);

    function inc(){
         setCount(count+1);
        refCount.current += 1; //or can give refCount.current++
        // setCount(precount=>precount +1); //updater function
        // console.log('count:'+count)
        // console.log('refCount:'+refCount.current)
    }
    useEffect(()=>{
        // console.log(count)
        console.log(refCount)
    })
    return(
        <>
            <h2>{data}</h2>
            <h2 className="m-5">{refCount.current}</h2>
            <button className='mx-5 btn btn-primary' onClick={inc}>Up</button>
            <button className="btn btn-secondary" onClick={()=>{setCount(refCount.current)}}>Update</button>
        </>
    )
}
export default Counter;