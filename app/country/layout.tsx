"use client"

import { usePathname } from "next/navigation";

const layout = ({ children }) => {

    const pathname = usePathname();
    const linkClass = (path: string) => pathname.startsWith(path);

    return (
        <>
            <div className="px-11 py-7">
                <div className="">
                    {/* <div className="grid grid-cols-5 divide-gray-200 divide-x border border-gray-200">
                        <div className={`p-4 text-center uppercase ${linkClass("/country/list") ? 'bg-slate-600 text-white' : '  text-gray-700'}`}>List</div>
                        <div className={`p-4 text-center uppercase ${linkClass("/country/create") ? 'bg-teal-600 text-white' : '  text-gray-700'}`}>Add</div>
                        <div className={`p-4 text-center uppercase ${linkClass("/country/inspect") ? 'bg-sky-600 text-white' : '  text-gray-700'}`}>Inspect</div>
                        <div className={`p-4 text-center uppercase ${linkClass("/country/update") ? 'bg-yellow-600 text-white' : '  text-gray-700'}`}>Update</div>
                        <div className={`p-4 text-center uppercase ${linkClass("/country/delete") ? 'bg-red-600 text-white' : '  text-gray-700'}`}>Delete</div>
                    </div> */}
                    {children}
                </div>
            </div>
        </>
    );
}

export default layout;