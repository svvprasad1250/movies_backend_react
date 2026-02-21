import React from 'react'

function CustomInput({name,type,errors,formfeilds,setFormfeilds,Placeholder}) {
    const myerr = errors[name].split(", ")
    return (
        <div className='flex flex-col w-[90%] sm:w-70 md:w-80 lg:w-90 my-5'>
            <input type={type}
                className={`${errors[name] ? 'border-red-600 border-2 outline-0 rounded-lg h-10 p-1' : 'border outline-0 rounded-lg h-10 p-1'}`}
                placeholder={Placeholder}
                value={formfeilds[name] === 0 ? "" : formfeilds[name]}
                onChange={(e)=>setFormfeilds(prev=>({
                    ...prev,
                    [name]: type === "number" ? Number(e.target.value) : e.target.value
                })
                )}
                />
                {
                    errors[name] &&(
                        <div className='mt-2 ml-2 text-red-600'>{
                            myerr.map((item,index)=>(
                                <ul key={index}>
                                    <li> {item} </li>
                                </ul>
                            ))
                        }</div>
                    )
                }
        </div>
    )
}

export default CustomInput
