import React, { useEffect, useState } from 'react'
import Icons from '../icons/icons';
import { toast } from 'react-toastify';
import { useMovie } from '../../context/movieContext/movieContext';

function AddMoviemodal({isOpen,isClose,movieToedit,iseditmv}) {
    const {addMovie,updateMovie} = useMovie();
    const [formfeilds,setFormfeilds]=useState({
        title:"",
        year:0,
        genre:"",
        rating:"",
    })

    useEffect(()=>{
        const loadmv=()=>{
            if(iseditmv && movieToedit){
                setFormfeilds({
                    title:movieToedit.title,
                    year:movieToedit.year,
                    genre:movieToedit.genre,
                    rating:movieToedit.rating
                })
            }
        }
        loadmv()
    },[iseditmv,movieToedit])

    const [errors,setErrors] = useState({
        title:"",
        year:"",
        genre:"",
        rating:"",
    });
    const handleSubmit=async()=>{
        const {title,genre,year,rating} = formfeilds;
        let newErrors = {
            title:"",
            year:"",
            genre:"",
            rating:"",
        }

        if(!title) newErrors.title="Please Enter the Title";
        if(!year) newErrors.year="Please Enter the Year";
        if(!genre) newErrors.genre="Please Enter the Genre";
        if(!rating) newErrors.rating="Please Enter the Rating";

        if(newErrors.title || newErrors.year || newErrors.genre || newErrors.rating){
            setErrors(newErrors);
            return;
        }
        try{
            if(iseditmv && movieToedit){
                await updateMovie(movieToedit.id,formfeilds)
                toast.success("updated Movie successffully")
            }else{
                await addMovie(formfeilds);
                toast.success("Movie added successffully")
            }
        }catch(err){
            console.log(err)
        }
        setFormfeilds({
            title:"",
            year:0,
            genre:"",
            rating:"",
        })
        setErrors({
            title:"",
            year:"",
            genre:"",
            rating:"",
        })
        isClose()
    };

    const handleClose=()=>{
        isClose()
        setFormfeilds({
            title:"",
            year:0,
            genre:"",
            rating:"",
        })
        setErrors({
            title:"",
            year:"",
            genre:"",
            rating:"",
        })
    }

    if(!isOpen) return null;
    return (
        <div
        className='fixed z-50 inset-0 flex flex-col justify-center items-center bg-[rgba(0,0,0,0.3)] w-full h-screen'
        >
            <div className='bg-sky-200 w-140  rounded-2xl p-4'>
                <div className='flex justify-end items-center'>
                    <button className='text-2xl'
                    onClick={handleClose}
                    >
                        <Icons iconName={"close"} size={32} color={"black"} />
                    </button>
                </div>
                <div
                    className='
                    w-[90%]
                    sm:w-100
                    md:w-112.5
                    lg:w-125
                    min-h-100
                    rounded-lg
                    flex flex-col
                    items-center
                    justify-center
                    p-6'
                >
                    <div className='flex flex-col w-[90%] sm:w-70 md:w-80 lg:w-90 my-5'>
                        <input type="text"
                        className={`${errors.title ? 'border-red-600 border-2 outline-0 rounded-lg h-10 p-1' : 'border outline-0 rounded-lg h-10 p-1'}`}
                        placeholder='Movie Title'
                        value={formfeilds.title}
                        onChange={(e)=>setFormfeilds(prev=>({...prev,title:e.target.value}))}
                        />
                        {
                            errors.title &&(
                                <p className='mt-2 ml-2 text-red-600'>{errors.title}</p>
                            )
                        }
                    </div>
                    <div className='flex flex-col w-[90%] sm:w-70 md:w-80 lg:w-90 my-5'>
                        <input type="number"
                        className={`${errors.year ? 'border-red-600 border-2 outline-0 rounded-lg h-10 p-1' : 'border outline-0 rounded-lg h-10 p-1'}`}
                        placeholder='year'
                        value={formfeilds.year === 0 ? "" : formfeilds.year}
                        onChange={(e)=>setFormfeilds(prev=>({...prev,year:Number(e.target.value)}))}
                        />
                        {
                            errors.year &&(
                                <p className='mt-2 ml-2 text-red-600'>{errors.year}</p>
                            )
                        }
                    </div>
                    <div className='flex flex-col w-[90%] sm:w-70 md:w-80 lg:w-90 my-5'>
                        <input type="text"
                        className={`${errors.genre ? 'border-red-600 border-2 outline-0 rounded-lg h-10 p-1' : 'border outline-0 rounded-lg h-10 p-1'}`}
                        placeholder='Genre'
                        value={formfeilds.genre}
                        onChange={(e)=>setFormfeilds(prev=>({...prev,genre:e.target.value}))}
                        />
                        {
                            errors.genre &&(
                                <p className='mt-2 ml-2 text-red-600'>{errors.genre}</p>
                            )
                        }
                    </div>
                    <div className='flex flex-col w-[90%] sm:w-70 md:w-80 lg:w-90 my-5'>
                        <input type="text"
                        className={`${errors.rating ? 'border-red-600 border-2 outline-0 rounded-lg h-10 p-1' : 'border outline-0 rounded-lg h-10 p-1'}`}
                        placeholder='Rating'
                        value={formfeilds.rating}
                        onChange={(e)=>setFormfeilds(prev=>({...prev,rating:e.target.value}))}
                        />
                        {
                            errors.rating &&(
                                <p className='mt-2 ml-2 text-red-600'>{errors.rating}</p>
                            )
                        }
                    </div>
                    <div className='flex flex-col w-[90%] sm:w-70 md:w-80 lg:w-90 my-5 rounded-lg bg-lime-200 h-10 items-center justify-center'
                    onClick={handleSubmit}
                    >
                        <button className='font-semibold'>
                            { iseditmv ? "Update now":"Add now" }
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddMoviemodal
