import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../store/hooks";

function PublicRoutes(){
    const {user,token,authLoading} = useAppSelector((state)=>state.auth);
    if(authLoading){
        return(
            <div>
                <p>Loading....</p>
            </div>
        )
    }
    if(token && user){
        return <Navigate to="/" replace/>  
    }
    return <Outlet/>;
}

export default PublicRoutes;