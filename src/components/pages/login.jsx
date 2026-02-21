import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import CustomInput from '../customInputs/custominput';
import Icons from '../icons/icons';
import { useAuth } from '../../context/authContext/authContext';

function Login() {
    const {loginUser} = useAuth()
    const navigate = useNavigate()
    const [formfeilds,setFormfeilds]=useState({
        email:"",
        passwd:"",
    })

    const [errors,setErrors] = useState({
        email:"",
        passwd:"",
    });

    const handleSubmit=async()=>{
        const {email,passwd} = formfeilds;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let newErrors = {email:"",passwd:""};
        let passwdErr = [];

        if(!email) newErrors.email="Please Enter email";
        else if(!emailRegex.test(email)) newErrors.email="Enter Valid Email"

        if(!passwd) passwdErr.push("Pleas Enter Password")
        else {
            if(passwd.length < 8) passwdErr.push("8 characters");
            if(!/[A-Za-z]/.test(passwd)) passwdErr.push("at least one letter!")
            if(!/\d/.test(passwd)) passwdErr.push(" at least one number!")
            if(!/[@$!%*?&]/.test(passwd)) passwdErr.push("at least one special character!")
        }
        if(passwdErr.length > 0){
            newErrors.passwd = passwdErr.join(", ")
        }
        if (newErrors.email || newErrors.passwd) {
            setErrors(newErrors);
            return;
        }
        const result = await loginUser(email,passwd)
        if(result.success){
            toast.success("logged in successfully!")
            navigate("/")
        }else{
            toast.error(result.message);
        }
        setFormfeilds({
            email:"",passwd:""
        })
    }
    return (
        <>
            <div
            className='bg-blue-200 w-full h-screen flex flex-col items-center justify-center'
            >
                <p className='text-2xl sm:text-lg md:text-xl lg:text-2xl font-bold mb-4'>Login To Continue</p>
                <form className='
                    bg-violet-100
                    w-[90%]
                    sm:w-100
                    md:w-112.5
                    lg:w-125
                    min-h-100
                    rounded-lg
                    flex flex-col
                    items-center
                    justify-center
                    p-6
                    '
                    onSubmit={(e)=>{e.preventDefault(); handleSubmit()}}
                    >
                    <CustomInput
                    name={"email"}
                    type={"email"}
                    errors={errors}
                    setFormfeilds={setFormfeilds}
                    formfeilds={formfeilds}
                    Placeholder={"Email"}
                    />
                    <CustomInput
                    name={"passwd"}
                    type={"password"}
                    errors={errors}
                    formfeilds={formfeilds}
                    setFormfeilds={setFormfeilds}
                    Placeholder={"Password"}
                    />
                    <button type='submit' className='flex flex-col w-[90%] sm:w-70 md:w-80 lg:w-90 my-5 rounded-lg bg-amber-200 h-10 items-center justify-center'
                    >
                        <p className='font-semibold'>
                            Submit
                        </p>
                    </button>
                    <div className='w-[90%] cursor-pointer sm:w-70 md:w-80 lg:w-90 my-5  rounded-lg h-10 flex items-center justify-end'>
                        <div
                        className='flex items-center justify-center gap-2 bg-sky-300 border-2 border-amber-50 p-2 rounded-lg hover:bg-white hover:border-2 hover:border-slate-800'
                        onClick={()=>navigate("/signup")}
                        >
                            <p className='font-semibold'>Sign up here</p>
                            <Icons iconName={"arrow_forward"} />
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Login
