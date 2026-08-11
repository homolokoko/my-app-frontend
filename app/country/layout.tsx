"use client"

import { usePathname } from "next/navigation";

const layout = ({ children }) => {

    const pathname = usePathname();
    const linkClass = (path: string) => pathname.startsWith(path);

    return (
        <>
            <div className="px-11 py-7">
                <div className="">
                    <div className="grid grid-cols-5">
                        <div className={`p-7 text-center text-xl font-semibold uppercase ${linkClass("/country/list") ? 'bg-slate-300 text-white' : ' bg-slate-50 text-slate-500'}`}>List</div>
                        <div className={`p-7 text-center text-xl font-semibold uppercase ${linkClass("/country/create") ? 'bg-teal-300 text-white' : ' bg-teal-50 text-teal-500'}`}>Add</div>
                        <div className={`p-7 text-center text-xl font-semibold uppercase ${linkClass("/country/inspect") ? 'bg-sky-300 text-white' : ' bg-sky-50 text-sky-500'}`}>Inspect</div>
                        <div className={`p-7 text-center text-xl font-semibold uppercase ${linkClass("/country/update") ? 'bg-yellow-300 text-white' : ' bg-yellow-50 text-yellow-500'}`}>Update</div>
                        <div className={`p-7 text-center text-xl font-semibold uppercase ${linkClass("/country/delete") ? 'bg-red-300 text-white' : ' bg-red-50 text-red-500'}`}>Delete</div>
                    </div>
                    {children}
                </div>
            </div>
        </>
    );
}

export default layout;