"use client"

import { datapages } from "@/app/services/country";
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
        datapages(page, perpage, filter)
            .then(response => setDatatable(response.data))
    }



    return (
        <>
            <div className="px-11 py-7">
                <div className="overflow-hidden rounded-lg shadow border border-neutral-200">
                    <table className=" table w-full">
                        <thead>
                            <tr>
                                <td className="p-2 border border-gray-300 text-xs font-semibold">No.</td>
                                <td className="p-2 border border-gray-300 text-xs font-semibold">Common</td>
                                <td className="p-2 border border-gray-300 text-xs font-semibold">Official</td>
                                <td className="p-2 border border-gray-300 text-xs font-semibold">Created At</td>
                                <td className="p-2 border border-gray-300 text-xs font-semibold">Updated At</td>
                                <td className="p-2 border border-gray-300 text-xs font-semibold">Deleted At</td>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                datatable.data.map((elem, index) =>
                                    <tr key={elem.id}>
                                        <td className="p-2 border border-gray-300 text-xs">{index + 1}</td>
                                        <td className="p-2 border border-gray-300 text-xs">{elem.common}</td>
                                        <td className="p-2 border border-gray-300 text-xs">{elem.official}</td>
                                        <td className="p-2 border border-gray-300 text-xs">{elem.created_at}</td>
                                        <td className="p-2 border border-gray-300 text-xs">{elem.updated_at}</td>
                                        <td className="p-2 border border-gray-300 text-xs">{elem.deleted_at}</td>
                                    </tr>
                                )
                            }
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan={6} className="p-2 border border-gray-300">
                                    <div className="w-full flex p-3">
                                        <button onClick={() => pickPage(datatable.first_page_url)} className="px-3 text-xs text-center font-semibold py-1 hover:bg-gray-100 border border-gray-500">◀◀</button>
                                        {
                                            datatable.links.map((link, index) =>
                                                <button onClick={() => { pickPage(link.url) }} key={index + 1}
                                                    className={`px-3 text-xs text-center font-semibold py-1 hover:bg-gray-100 border border-gray-500 ${link.active ?? 'bg-sky-300'}`} >{link.label}</button>
                                            )
                                        }
                                        <button onClick={() => pickPage(datatable.last_page_url)} className="px-3 text-xs text-center font-semibold py-1 hover:bg-gray-100 border border-gray-500">▶▶</button>
                                    </div>
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>

        </>
    );
}
export default page;