import React, { useState } from 'react'
import Icons from '../icons/icons';
import Moviecard from '../cards/moviecard';
import { useNavigate } from 'react-router-dom';
import AlertModal from '../modals/alertModal';
import { toast } from 'react-toastify';
import AddMoviemodal from '../modals/addMoviemodal';
import { useMovie } from '../../context/movieContext/movieContext';

function Movies() {
    const {moviesData,delmovie,isDark} = useMovie();
    const [searchInput,setSearchInput] = useState("");
    const [isdelmv,setIsdelmv] = useState(false);
    const [iscreatemvOpen,setIscreatemvOpen] = useState(false);
    const [movieToedit,setMovieToedit] = useState(null);
    const [iseditmv,setIseditmv] = useState(false);

    const handleAddMovie=()=>{
        setIscreatemvOpen(true)
        setIseditmv(false)
        setMovieToedit(null)
    }
    const handleEditmv=(updatemv)=>{
        setIscreatemvOpen(true)
        setIseditmv(true)
        setMovieToedit(updatemv)
    }

    const navigate = useNavigate()
    const filterdMovies = moviesData.filter(mv=>mv.title.toLowerCase().includes(searchInput.toLowerCase()));
    return (
        <div className='flex flex-col w-full h-screen'>
            <div className='flex w-[90%] mx-auto my-4'>
                <div className='flex items-center justify-center gap-2 cursor-pointer bg-black text-white border-2 border-amber-50 p-2 rounded-lg hover:bg-white hover:border-2 hover:border-slate-800 hover:text-black' onClick={()=>navigate("/")} >
                    <Icons iconName={"arrow_back"} />
                    <p className='text-xl'> Back </p>
                </div>
            </div>
            <div className='w-[50%] mx-auto my-5 flex flex-col items-center justify-center p-5'>
                    <div className='my-5'>
                        <p className={`text-2xl font-semibold ${isDark ? "text-white":"text-black"}`}> Top Movies </p>
                    </div>
                    <div className={`flex border p-1 w-70 rounded-lg ${isDark ? 'border-slate-100':"border-black"}`}>
                        <div className=''>
                            <Icons iconName={"search"} color={isDark ? "white" : "black"} />
                        </div>
                        <div className='w-full'>
                            <input type="text"
                            className={`outline-0 w-full ${isDark ? 'text-white':"text-black"}`}
                            placeholder='Search Movie'
                            value={searchInput}
                            onChange={(e)=>setSearchInput(e.target.value)}
                            />
                        </div>
                    </div>
                    <div
                    className='mt-4 bg-green-300 border-2 border-amber-50 p-2 rounded-lg hover:bg-white hover:border-2 hover:border-slate-800'
                    onClick={handleAddMovie}
                    >
                        <div className='flex items-center justify-center gap-2'>
                            <button className='text-xl font-semibold'>
                                Add Movie
                            </button>
                            <Icons iconName={"add"} size={28} />
                        </div>
                    </div>
                    <div className='flex w-[60%] flex-col gap-5'>
                        {
                            filterdMovies.length > 0 ? (
                                filterdMovies.map((item) => (
                                <React.Fragment key={item.id}>
                                    <Moviecard
                                        title={item.title}
                                        genre={item.genre}
                                        onclick={()=>{
                                            navigate(`/movies/${item.id}`)
                                        }}
                                        ondelete={()=>setIsdelmv(true)}
                                        onEditmv={()=>handleEditmv(item)}
                                    />

                                    <AlertModal
                                        bgcolor={"red"}
                                        content={"delete the movie?"}
                                        islogout={isdelmv}
                                        onCancel={()=>setIsdelmv(false)}
                                        onSubmit={()=>{
                                            delmovie(item.id)
                                            toast.success("movie deleted successfully");
                                            setIsdelmv(false)
                                        }}
                                    />

                                    <AddMoviemodal
                                        isOpen={iscreatemvOpen}
                                        isClose={()=>setIscreatemvOpen(false)}
                                        movieToedit={movieToedit}
                                        iseditmv={iseditmv}
                                    />
                                </React.Fragment>
                                ))

                                ) : (
                                searchInput && (
                                    <p className={`text-lg font-semibold text-center my-4 ${isDark ? "text-white":"text-black"}`}>
                                        No movies found
                                    </p>
                                )
                            )
                        }
                    </div>
                </div>
                
        </div>
    )
}

export default Movies
