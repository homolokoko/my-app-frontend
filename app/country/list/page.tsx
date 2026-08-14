"use client"

import { datapages } from "@/app/services/country";
import Link from "next/link";
import { useEffect, useState } from "react";

const page = () => {

    let page: number = 1;
    let perpage: number = 10;
    let filter: object = {
        name: ""
    };
    const [datatable, setDatatable] = useState({
        data: [],
        links: [],
        first_page_url: '',
        last_page_url: ''
    });

    useEffect(() => { getResult(); }, []);

    const pickPage = (link: string) => {
        page = link.split('=')[1];
        getResult();

    }

    const getResult = () => {
        setDatatable({ data: [], links: [] });
        datapages(page, perpage, filter)
            .then(response => setDatatable(response.data))
    }



    return (
        <>
            <table className=" table w-full">
                <thead>
                    <tr>
                        <td className="p-2 border border-gray-300 text-xs font-semibold" rowSpan={2}>No.</td>
                        <td className="p-2 border border-gray-300 text-xs font-semibold" rowSpan={2}>Common</td>
                        <td className="p-2 border border-gray-300 text-xs font-semibold" rowSpan={2}>Official</td>
                        <td className="p-2 border border-gray-300 text-xs font-semibold">Action</td>
                    </tr>
                    <tr>
                        <td className="p-2 border border-gray-300 text-xs font-semibold">
                            <Link href="/country/create" className="p-1 text-xs font-semibold uppercase bg-indigo-600 text-white rounded">Add</Link>
                        </td>
                    </tr>
                </thead>
                <tbody>
                    {
                        datatable.data.length === 0 ?
                            <tr>
                                <td className="p-2 border border-gray-300 text-xs" colSpan={4}>Loading.....</td>
                            </tr>
                            : datatable.data.map((elem, index) =>
                                <tr key={elem.id}>
                                    <td className="p-2 border border-gray-300 text-xs">{index + 1}</td>
                                    <td className="p-2 border border-gray-300 text-xs">{elem.common}</td>
                                    <td className="p-2 border border-gray-300 text-xs">{elem.official}</td>
                                    <td className="p-2 border border-gray-300 text-xs">

                                        <div className="flex gap-1">
                                            <Link href={`/country/inspect/${elem.id}`} className="p-1 text-xs font-semibold uppercase bg-cyan-600 text-white rounded">Inspect</Link>
                                            <Link href={`/country/update/${elem.id}`} className="p-1 text-xs font-semibold uppercase bg-teal-600 text-white rounded">Update</Link>
                                            <Link href={`/country/delete/${elem.id}`} className="p-1 text-xs font-semibold uppercase bg-orange-600 text-white rounded">Delete</Link>
                                        </div>
                                    </td>
                                </tr>
                            )
                    }
                </tbody>
                <tfoot>
                    <tr>
                        <td colSpan={4} className="p-2 border border-gray-300">
                            <div className="w-full flex justify-start">
                                <div className="flex overflow-hidden rounded divide-x border">
                                    <button onClick={() => pickPage(datatable.first_page_url)} className="px-3 text-xs text-center font-semibold py-1 hover:bg-gray-100">◀◀</button>
                                    {
                                        datatable.links.map((link, index) =>
                                            <button disabled={link.active} onClick={() => { pickPage(link.url) }} key={index + 1}
                                                className={`px-3 text-xs text-center font-semibold py-1 ${link.active ? 'bg-gray-600 text-white' : 'hover:bg-gray-100 text-gray-600'}`} >{link.label}</button>
                                        )
                                    }
                                    <button onClick={() => pickPage(datatable.last_page_url)} className="px-3 text-xs text-center font-semibold py-1 hover:bg-gray-100">▶▶</button>
                                </div>
                            </div>
                        </td>
                    </tr>
                </tfoot>
            </table>

        </>
    );
}
export default page;