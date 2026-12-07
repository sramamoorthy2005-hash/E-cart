import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../store/hooks";
import type { ProtectedRole } from "../type/authType";

function ProtectedRoutes({allowedRoles}:ProtectedRole){
    const {user,token,authLoading} = useAppSelector((state)=>state.auth);
    if(authLoading){
        return(
            <div>
                <p>Loading....</p>
            </div>
        )
    }

    if(!user || !token){
        return <Navigate to="/login" replace />
    }
    

    if(allowedRoles && !allowedRoles.includes(user.role)){
        return  <Navigate to="/" replace />;
    }

        return <Outlet/>
}
export default ProtectedRoutes;