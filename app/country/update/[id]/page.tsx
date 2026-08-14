"use client"

import { edit } from "@/app/services/country";
import { useEffect, useState } from "react"
import { create } from "@/app/services/country";
import Link from "next/link";
import { useParams } from "next/navigation";

const page = () => {

    const param = useParams();

    const [common, setCommon] = useState("");
    const [official, setOfficial] = useState("");
    const [population, setPopulation] = useState("");

    useEffect(() => {
        edit(param.id)
            .then((response) => {
                let data = response.data;
                setCommon(data.common);
                setOfficial(data.official);
                setPopulation(data.population);
            })
    });

    const formSubmit = async () => {
        await create({ common: common, official: official, population: population })
            .then((response) => {
                setCommon("");
                setOfficial("");
                setPopulation("");
            });
    }

    return (
        <>
            <div className="p-5 rounded shadow flex gap-5">
                <div className="space-y-4">
                    <label htmlFor="">Comman Name</label>
                    <input type="text" value={common} onChange={(e) => setCommon(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                </div>

                <div className="space-y-4">
                    <label htmlFor="">Official Name</label>
                    <input type="text" value={official} onChange={(e) => setOfficial(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                </div>

                <div className="space-y-4">
                    <label htmlFor="">Population</label>
                    <input type="number" value={population} onChange={(e) => setPopulation(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                </div>

                <div className="flex justify-center items-center gap-5 p-5">
                    <button onClick={formSubmit} className="px-5 py-2 text-xs font-semibold uppercase bg-indigo-500 text-white rounded">Submit</button>
                    <Link href="/country/list" className="px-5 py-2 text-xs font-semibold uppercase bg-gray-100 text-gray-700 rounded">Back</Link>
                </div>
            </div>

        </>
    );

}

export default page;