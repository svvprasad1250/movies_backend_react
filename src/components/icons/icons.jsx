import React from 'react'

function Icons({iconName,size,color,onClick}) {
    return (
        <span className="material-symbols-outlined cursor-pointer"
        style={{fontSize:size,color:color}}
        onClick={onClick}
        >
            {iconName}
        </span>
    )
}

export default Icons
