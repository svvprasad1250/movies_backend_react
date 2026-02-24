import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import avengers from "../../assets/images/avengers1.jpg";
import Icons from "../icons/icons";
import { useMovie } from "../../context/movieContext/movieContext";

function MovieDetail() {
    const [movie, setMovie] = useState({});
    const {getMovieByid,isDark} = useMovie()
    const {id} = useParams();
    const navigate = useNavigate()
    useEffect(()=>{
        if(!id) return;
        const singlemv =async()=>{
            const data = await getMovieByid(id);
            data.img = avengers;
            setMovie(data)
        }
        singlemv()
    },[id])
    
    return (
        <div className="w-full h-screen flex items-center justify-start flex-col">
            <div className='flex w-[90%] mx-auto my-4'>
                <div className='flex items-center justify-center gap-2 cursor-pointer bg-black text-white border-2 border-amber-50 p-2 rounded-lg hover:bg-white hover:border-2 hover:border-slate-800 hover:text-black' 
                onClick={()=>navigate("/movies/")} >
                    <Icons iconName={"arrow_back"} />
                    <p className='text-xl'> Back </p>
                </div>
            </div>
            <p className={`text-2xl my-4 font-bold ${isDark ? "text-white":"text-black"}`}>{movie.title}</p>
            <div>
                <img src={avengers} alt="" className="w-70" />
            </div>
            <div className="my-4 w-65 p-2 flex items-center justify-between">
                <p className={`text-lg font-semibold ${isDark ? "text-white":"text-black"}`}> {movie.year} </p>
                <p className={`text-lg font-semibold ${isDark ? "text-white":"text-black"}`}> {movie.genre} </p>
            </div>
        </div>
    );
    }

export default MovieDetail;
