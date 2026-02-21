import React, { useState } from 'react'
import AlertModal from '../modals/alertModal';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import Icons from '../icons/icons';
import { useAuth } from '../../context/authContext/authContext';


function Home() {
    const { currentUser, logoutUser } = useAuth();
    const user = currentUser.userName;
    const [islogout,setIslogout] = useState(false);
    const navigate = useNavigate()
    return (
        <>
            <div className='flex flex-col w-full h-screen'>
                <div className='flex items-center justify-between m-4'>
                    <div>
                        <p className='text-2xl'>Hello <span className='font-semibold'>{user} 🙏 </span> </p>
                    </div>
                    <div
                    className=' flex gap-2 items-center font-semibold justify-center mt-4 bg-red-300 border-2 border-amber-50 p-2 rounded-lg hover:bg-white hover:border-2 hover:border-slate-800'
                    onClick={()=>{
                        setIslogout(true)
                    }}
                    >
                        <button >Logout</button>
                        <Icons iconName={"logout"} />
                    </div>
                </div>
                <div className='flex items-center justify-center ' >
                    <div className='flex items-center justify-center' onClick={()=>navigate("/movies")}>
                        <button
                        className='text-2xl font-bold border-2 p-2 bg-green-300 rounded-lg border-white hover:border-2 hover:border-black hover:bg-white '
                        >
                            Top Movies
                        </button>
                        <Icons iconName={"arrow_forward"} size={42} />
                    </div>
                </div>
            </div>
            <AlertModal
            bgcolor={"lime"}
            content={"log out"}
            islogout={islogout}
            onCancel={()=>setIslogout(false)}
            onSubmit={()=>{
                logoutUser();
                toast.success("logged out successfully !")
                setIslogout(false)
            }}
            />
        </>
    )
}

export default Home
