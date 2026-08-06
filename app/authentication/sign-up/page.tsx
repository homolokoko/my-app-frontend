"use client"

import { signup } from "@/app/services/user";

export default function page() {
    let name: string;
    let email: string;
    let password: string;
    let password_confirmation: string;
    const setName = (param: string) => name = param;
    const setEmail = (param: string) => email = param;
    const setPassword = (param: string) => password = param;
    const setPasswordConfirmation = (param: string) => password_confirmation = param;

    const formSubmit = async () => {
        await signup({ name: name, email: email, password: password, password_confirmation: password_confirmation })
            .then(response => console.log('response', response));
    }

    return (
        <>
            <div className="px-7 py-5 flex w-full justify-center">
                <div className="space-y-4 p-5 rounded shadow-sm pt-10 w-96">
                    <div>
                        <label className="block text-sm" htmlFor="">Name</label>
                        <input type="text" onChange={(e) => setName(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                    </div>
                    <div>
                        <label className="block text-sm" htmlFor="">User Id</label>
                        <input type="text" onChange={(e) => setEmail(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                    </div>
                    <div>
                        <label className="block text-sm" htmlFor="">Password</label>
                        <input type="password" onChange={(e) => setPassword(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                    </div>
                    <div>
                        <label className="block text-sm" htmlFor="">Confirm Password</label>
                        <input type="password" onChange={(e) => setPasswordConfirmation(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                    </div>

                    <div className="flex justify-center items-center gap-5 p-5">
                        <button onClick={formSubmit} className="px-5 py-2 text-xs font-semibold uppercase bg-indigo-500 text-white rounded">Sign Up</button>
                        <button className="px-5 py-2 text-xs font-semibold uppercase bg-gray-100 text-gray-700 rounded">Back</button>
                    </div>
                </div>

            </div>
        </>
    );
}