"use client"

import { useState } from "react"
import { create } from "@/app/services/country";

const page = () => {

    const [common, setCommon] = useState("");
    const [official, setOfficial] = useState("");
    const [population, setPopulation] = useState("");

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
            <div className="px-11 py-7">

                <div className="p-5 rounded shadow flex flex-col gap-5">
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
                        <button className="px-5 py-2 text-xs font-semibold uppercase bg-gray-100 text-gray-700 rounded">Back</button>
                    </div>
                </div>

            </div>
        </>
    );

}

export default page;