import type { ButtonType } from "../type/buttonType";

function Button({value,varient='none',icon,className='',...res}:ButtonType){
    const colors = {
        none:'',
        black:'bg-black/80 hover:bg-black/70',
        sky:'bg-sky-400',
        red:'bg-red-400',
        yellow:'bg-yellow-400',
        green:'bg-emerald-400'
    }
    return(
        <button {...res} className={`py-1 px-1  cursor-pointer ${colors[varient]} ${className}`}>{value}{icon}</button>
    )
}
export default Button;