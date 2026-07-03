import { useState,useContext } from "react";
import Counter from "./Counter";
import { dataContext } from "./Home";

function Login(){
    const [pwd1,setPwd1]=useState("")
    const [pwd2,setPwd2]=useState("")
    const [same,setSame]=useState(true)
    const data = useContext(dataContext)
    function handlePwdChange(event){
        setPwd1(event.target.value)
    }
    function handlePwd1Change(event){
        setPwd2(event.target.value)
        //  console.log(pwd1,pwd2)            /*asynschronous function so while printing the pwds the last 
        //                                   character will not be printed*/
         
        
        if(pwd1==event.target.value){
            console.log("matching");
            setSame(true)
        }
        else{
            console.log("not matching");
            setSame(false)
        }
    }
    
    return (
        <>
            <h2>{data}</h2>
            <Counter/>
            <form className="my-5" style={{width:"50%",margin:"auto"}}>
                <div className="mb-3">
                    <label  className="form-label">Email address</label>
                    <input type="email" className="form-control"  />
                
                </div>
                <div className="mb-3">
                    <label  className="form-label">Password</label>
                    <input value={pwd1} onChange={handlePwdChange} type="password" className="form-control" id="exampleInputPassword1" />
                </div>
                 <div className="mb-3">
                    <label  className="form-label">Re-enter Password</label>
                    <input value={pwd2} onChange={handlePwd1Change} type="password" className="form-control" id="exampleInputPassword1" />
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox"  className="form-check-input" id="exampleCheck1" />
                    <label className="form-check-label" >I Agree</label>
                </div>
                {!same && <p>
                    passwords dont match
                </p>}

                <button type="submit" className="btn btn-primary">Create Account</button>
            </form>
        </>
    )

}

export default Login;