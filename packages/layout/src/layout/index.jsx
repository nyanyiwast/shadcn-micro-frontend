import { Outlet } from "react-router-dom";
export default function MainLayout() {
    return (
        <div className="p-4">
            <Outlet />
        </div>    
    )
}