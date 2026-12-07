import type { InputType } from "../type/inputType";

function Input ({label,className='',...res}:InputType){
    return(
        <div>
            <label htmlFor={label}>{label}</label>
            <input  {...res} className={`py-1  px-2  ${className}`} />
        </div>
    )
}
export default Input;