import React from 'react'
import Icons from '../icons/icons';

function AlertModal({islogout,onSubmit,onCancel,content,bgcolor}) {
    const colorclass={
        red:"bg-red-200",
        lime:"bg-lime-100"
    }
    if(!islogout) return;
    return (
        <div
        className='fixed z-50 inset-0 flex flex-col justify-center items-center bg-[rgba(0,0,0,0.3)] w-full h-screen'
        >
            <div className={`${colorclass[bgcolor] || 'bg-slate-400'} w-112.5 h-70 rounded-2xl p-4`}>
                <div className='flex justify-end items-center'>
                    <button className='text-2xl'
                    onClick={onCancel}
                    >
                        <Icons iconName={"close"} size={32} color={"black"} />
                    </button>
                </div>
                <div className='flex flex-col justify-center items-center '>
                    <p className='text-2xl my-5'> Are you sure to {content} </p>
                    <div className='flex gap-5'>
                        <button className='text-2xl w-25 mt-5 bg-sky-200 p-1.5 rounded-lg flex items-center justify-center'
                        onClick={onSubmit}
                        >
                        <Icons iconName={"check"} size={32} />
                        <span>Yes</span>
                        </button>
                        <button className='text-2xl w-25 mt-5 bg-gray-200 p-1.5 rounded-lg flex items-center justify-center'
                        onClick={onCancel}
                        >
                        <Icons iconName={"close"} size={32} />
                        <span>No</span>
                    </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AlertModal
