import React from 'react'
import Icons from '../icons/icons'

function Moviecard({title,genre,onclick,ondelete,onEditmv}) {
    return (
        <div className='border-2 bg-slate-300 w-full flex flex-col p-3 rounded-lg my-5'>
            <div className='flex items-center justify-center my-2 cursor-pointer'>
                <p className='font-bold text-lg'> {title}</p>
            </div>
            <div className='flex items-center justify-center my-3'>
                <p className='text-xl'>{genre}</p>
            </div>
            <div className='flex items-center justify-between w-[80%] mx-auto p-2 gap-4'>
                <div className='border-2 p-1 rounded-lg flex gap-2 items-center justify-center text-violet-700' onClick={onclick} >
                    <button>Know more</button>
                    <Icons iconName={"arrow_forward_ios"} />
                </div>
                <div className='flex items-center justify-between gap-5'>
                    <button className='border-green-700 border-2 p-1 rounded-lg flex gap-1.5' onClick={onEditmv} >
                        <span className='text-md font-medium text-emerald-700'>Edit</span>
                        <Icons iconName={"edit"} color={"green"} />
                    </button>
                    <button className='border-red-500 border-2 p-1 rounded-lg flex gap-1.5' onClick={ondelete}>
                        <span className='text-md font-medium text-red-500'>Delete</span>
                        <Icons iconName={"delete"} color={"red"} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Moviecard
