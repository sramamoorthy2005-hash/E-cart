export interface ButtonType extends React.ComponentProps<'button'>{
    value?:string;
    varient?:'none'|'black'|'sky'|'red'|'yellow'|'green';
    icon?:React.ReactNode;
}