import React, { useEffect, useState } from 'react'
import api from '../../api/api';
import { MovieContext } from './movieContext';
import { useAuth } from '../authContext/authContext';

function MovieProvider({children}) {
    const [moviesData,setMoviesData] = useState([])
    const [isDark,setIsDark] = useState(false);
    const {currentUser,setCurrentUser} = useAuth();

    useEffect(() => {
        const darkm=()=>{
            if (currentUser) {
                setIsDark(currentUser.darkMode);
            }
        }
        darkm()
    }, [currentUser]);
    
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [isDark]);

    useEffect(()=>{
        if(!currentUser) return
        const fetchdata = async()=>{
            try{
                const res = await api.get("/api/movies/");
                setMoviesData(res.data)
            }catch(err){
                console.log(err)
            }
        }
        fetchdata()
    },[currentUser])
    

    console.log(moviesData)
    const getMovieByid =async(id)=>{
        try{
            const res = await api.get(`/api/movies/${id}`);
            return res.data;
        }catch(err){
            console.log(err)
        }
    }
    const delmovie = async(id)=>{
        try{
            await api.delete(`/api/movies/${id}`);
            setMoviesData(prev=>prev.filter(p=>p.id !== id))
        }catch(err){
            console.log(err)
        }
    }
    const addMovie=async(newmv)=>{
        try{
            const res = await api.post("/api/movies",newmv);
            setMoviesData(prev=>[...prev,res.data])
        }catch(err){
            console.log(err)
        }
    }
    const darkMode = async() => {
        const updatedmode = !isDark
        try{
            await api.put(`/api/users/${currentUser.userId}`,{
                darkMode:updatedmode
            });
            setIsDark(updatedmode)
            const updatedUser ={
                ...currentUser,darkMode:updatedmode
            }
            setCurrentUser(updatedUser)
            localStorage.setItem("user",JSON.stringify(updatedUser))
        }catch(err){
            console.log(err)
        }
    };

    const updateMovie=async(id,upmovie)=>{
        try{
            await api.put(`/api/movies/${id}`,upmovie);
            setMoviesData(prev=>
                prev.map(p=>p.id === id ? {...p,...upmovie} : p)
            )
        }catch(err){
            console.log(err)
        }
    }
    return (
        <MovieContext.Provider
        value={
            {
                getMovieByid,
                updateMovie,
                addMovie,
                delmovie,
                moviesData,
                darkMode,
                isDark
            }
        }
        >
            {children}
        </MovieContext.Provider>
    )
}

export default MovieProvider
