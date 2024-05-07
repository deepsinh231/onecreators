import React, { useId } from 'react'

const Input = React.forwardRef(function Input({
    label,
    type = "text",
    className = "",
    wfull = "w-full", placeholder,
    ...props
}, ref) {
    const id = useId();
    return (
        <div className={`${wfull}`}>
            {label && <label className='inline-block px-3 mb-1'
                htmlFor={id}>
                {label}</label>}
            <input className={`px-3 py-2 hover:bg-[#9b9b9b49] shadow-input bg-white text-[#696878] focus:bg-gray-50 duration-500 hover:border-2 border-2 border-white 
            hover:border-[#6f6f70] w-full ${className}`} placeholder={placeholder} type={type} ref={ref} {...props} id={id} />
        </div>
    )

})
export default Input;