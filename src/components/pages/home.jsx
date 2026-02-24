import React, { useState } from 'react'
import AlertModal from '../modals/alertModal';
import { useNavigate } from 'react-router-dom';
import Icons from '../icons/icons';
import { useAuth } from '../../context/authContext/authContext';
import SideMenu from '../sidemenu';
import { useMovie } from '../../context/movieContext/movieContext';


function Home() {
    const { currentUser } = useAuth();
    const {isDark} = useMovie();
    const user = currentUser.userName;
    const [sidemenu,setSidemenu] = useState(false);
    const navigate = useNavigate();
    return (
        <>
            <div className="flex flex-col w-full h-screen">
                <div className='flex items-center justify-between m-4'>
                    <div>
                        <p className={`text-2xl ${isDark ? "text-white":"text-black"}`}>Hello <span className='font-semibold'>{user} 🙏 </span> </p>
                    </div>
                    <div
                    className=' flex gap-2 items-center font-semibold justify-center mt-4 bg-red-300 border-2 border-amber-50 p-2 rounded-lg hover:bg-white hover:border-2 hover:border-slate-800'
                    onClick={()=>{
                        setSidemenu(true)
                    }}
                    >
                        <Icons iconName={"menu"} />
                    </div>
                </div>
                <div className='flex items-center justify-center ' >
                    <div className='flex items-center justify-center' onClick={()=>navigate("/movies")}>
                        <button
                        className='text-2xl font-bold border-2 p-2 bg-green-300 rounded-lg border-white hover:border-2 hover:border-black hover:bg-white '
                        >
                            Top Movies
                        </button>
                        <Icons iconName={"arrow_forward"} size={42} color={isDark ? "white" : "black"} />
                    </div>
                </div>
            </div>
            <SideMenu
            ismenuOpen={sidemenu}
            menuClose={()=>setSidemenu(false)}
            />
        </>
    )
}

export default Home
