"use client"

import { useState } from "react"

export default function page() {

    let data: object = { email: null, password: null }

    let [emailChecked, verifyEmailCheck] = useState(true);
    let [passwordChecked, verifyPasswordCheck] = useState(false);
    let [verifyChecked, verifyVerifyCheck] = useState(false);

    const setEmail = (param: string) => { data.email = param; }

    const checkEmail = (param: boolean) => {
        verifyEmailCheck(!param);
        verifyPasswordCheck(param)
        verifyVerifyCheck(!param)
    };

    const checkPassword = (param: boolean) => {
        verifyEmailCheck(!param);
        verifyPasswordCheck(!param)
        verifyVerifyCheck(param)
    };

    return (
        <>
            <div className="px-7 py-5 flex w-full justify-center">
                <div className="space-y-4 p-5 rounded shadow-sm pt-10 w-96">
                    <ol className="flex items-center w-full gap-5">
                        <li className={`flex w-full items-center text-fg-brand after:content-[''] ${emailChecked && 'text-green-500'} after:w-full after:h-1 after:border-b after:border-brand-subtle after:border-4 after:inline-block after:ms-4 after:rounded-full text-3xl`}>🆔</li>
                        <li className={`flex w-full items-center after:content-[''] ${passwordChecked && 'text-green-500'} after:w-full after:h-1 after:border-b after:border-default after:border-4 after:inline-block  after:ms-4 after:rounded-full text-3xl`}>🔒︎</li>
                        <li className={`flex items-center w-full text-3xl ${verifyChecked && 'text-green-500'}`}>🗹</li>
                    </ol>
                    {emailChecked && <div>
                        <div>
                            <label className="block text-sm" htmlFor="">User Id</label>
                            <input type="text" onChange={(e) => setEmail(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                        </div>
                        <div className="flex justify-center items-center gap-5 p-5">
                            <button onClick={() => { checkEmail(true) }} className="px-5 py-2 text-xs font-semibold uppercase bg-indigo-500 text-white rounded">Sign In</button>
                            <button className="px-5 py-2 text-xs font-semibold uppercase bg-gray-100 text-gray-700 rounded">Back</button>
                        </div>
                    </div>}
                    {passwordChecked && <div>
                        <div>
                            <label className="block text-sm" htmlFor="">Password</label>
                            <input type="password" onChange={(e) => setEmail(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                        </div>
                        <div>
                            <label className="block text-sm" htmlFor="">Confirm Password</label>
                            <input type="password_confirmation" onChange={(e) => setEmail(e.target.value)} className="border border-gray-300 rounded px-4 py-1 w-full" />
                        </div>
                        <div className="flex justify-center items-center gap-5 p-5">
                            <button onClick={() => { checkPassword(true) }} className="px-5 py-2 text-xs font-semibold uppercase bg-indigo-500 text-white rounded">Sign In</button>
                            <button className="px-5 py-2 text-xs font-semibold uppercase bg-gray-100 text-gray-700 rounded">Back</button>
                        </div>
                    </div>}
                </div>
            </div>
        </>
    );
}