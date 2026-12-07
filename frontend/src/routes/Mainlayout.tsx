import { Outlet } from "react-router";
import Nav from "../components/Nav";

function Mainlayout(){
    return(
        <>
            <Nav/>
            <Outlet/>
        </>
    )
}
export default Mainlayout;