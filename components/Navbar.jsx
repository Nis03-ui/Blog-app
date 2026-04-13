import { User, Search, Bell } from "lucide-react";
export default function Navbar(){
    return(
        <div className="h-20 w-full flex justify-between bg-white broder rounded-xl shadow-xl">
            <h1 className="text-black flex items-center px-2 font-bold text-4xl">PULSE</h1>

            <h1 className="flex items-center text-black">EXPOLRE</h1>

            <div className="flex space-x-6 items-center">
                <div className="text-black text-2xl p-4"><Search/></div>
             <div className="text-black text-2xl p-4 "><Bell/></div>
            </div>





        </div>
    )
}