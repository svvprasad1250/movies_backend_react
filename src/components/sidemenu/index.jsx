import React, { useState } from 'react'
import Icons from '../icons/icons';
import AlertModal from '../modals/alertModal';
import { useAuth } from '../../context/authContext/authContext';
import { toast } from 'react-toastify';
import { useMovie } from '../../context/movieContext/movieContext';
import Switch from 'react-switch';

function SideMenu({ismenuOpen,menuClose}) {
    const { logoutUser} = useAuth();
    const {darkMode,isDark} = useMovie();
    const [islogout,setIslogout] = useState(false);
    const bgcolor={
        black:'bg-black',
        white:"bg-slate-100"
    }

    if(!ismenuOpen) return;
    return (
        <div className={`fixed inset-0 bg-opacity-40 z-40 ${isDark ? "bg-[rgba(255,255,255,0.2)]" : "bg-[rgba(0,0,0,0.2)]"} `}>
            <div
            className={`fixed top-0 p-2 right-0 h-full w-70 shadow-lg z-50 transform transition-transform duration-300 ${isDark ? bgcolor['black'] : bgcolor['white']}`}
            >
                <div className='my-4 flex items-center justify-end p-2' >
                    <Icons iconName={"close"} color={isDark ? "white" : "black" } onClick={menuClose} size={38} />
                </div>
                <div className='border border-slate-300'></div>
                <div
                className={`flex gap-2 w-[50%] mx-auto my-4 items-center border-b ${isDark ? 'border-b-black' :"border-b-white"} justify-center hover:border-b hover:border-sky-600 cursor-pointer`}
                onClick={()=>setIslogout(true)}
                >
                    <p className={`font-semibold text-lg ${isDark ? 'text-white':"text-black"} `}> Logout </p>
                    <Icons iconName={"logout"} color={isDark ? "white" : "black" } />
                </div>
                <div className='flex w-[70%] items-center justify-between mx-auto my-5'>
                    <p className={`${isDark ? 'text-white':"text-black"}`} > Dark mode </p>
                    <Switch
                    checked={isDark}
                    onChange={darkMode}
                    height={20}
                    width={40}
                    handleDiameter={12}
                    onColor="#fff"
                    offColor="#000"
                    onHandleColor="#000"
                    offHandleColor="#fff"
                    uncheckedIcon={false}
                    checkedIcon={false}
                    />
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
        </div>
    )
}

export default SideMenu
