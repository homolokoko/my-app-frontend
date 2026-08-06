"use client"

import { signin } from "@/app/services/user";

export default function page() {
    let email: string;
    let password: string;
    const setEmail = (param: string) => email = param;
    const setPassword = (param: string) => password = param;

    const formSubmit = async () => {
        await signin({ email: email, password: password })
            .then(response => console.log('response', response));
    }

    return (
        <>
            <div className="px-7 py-5 flex w-full justify-center">
                <div className="space-y-4 p-5 rounded shadow-sm pt-10 w-96">
                    <div>
                        <label className="block text-sm" htmlFor="">User Id</label>
                        <input type="text" onChange={(e) => setEmail(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                    </div>
                    <div>
                        <label className="block text-sm" htmlFor="">Password</label>
                        <input type="password" onChange={(e) => setPassword(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                    </div>
                    <div className="flex justify-center items-center gap-5 p-5">
                        <button onClick={formSubmit} className="px-5 py-2 text-xs font-semibold uppercase bg-indigo-500 text-white rounded">Sign In</button>
                        <button className="px-5 py-2 text-xs font-semibold uppercase bg-gray-100 text-gray-700 rounded">Back</button>
                    </div>
                </div>

            </div>
        </>
    );
}