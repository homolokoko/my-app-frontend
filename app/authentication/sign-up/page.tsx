export default async function page() {

    return (
        <>
            <div className="px-7 py-5 flex w-full justify-center">
                <div className="space-y-4 p-5 rounded shadow-sm pt-10 w-96">
                    <div>
                        <label className="block text-sm" htmlFor="">Name</label>
                        <input type="text" className="border border-gray-300 rounded px-4 py-1 w-full" />
                    </div>
                    <div>
                        <label className="block text-sm" htmlFor="">Email</label>
                        <input type="email" className="border border-gray-300 rounded px-4 py-1 w-full" />
                    </div>
                    <div>
                        <label className="block text-sm" htmlFor="">Password</label>
                        <input type="password" className="border border-gray-300 rounded px-4 py-1 w-full" />
                    </div>
                    <div>
                        <label className="block text-sm" htmlFor="">Confirm Password</label>
                        <input type="password" className="border border-gray-300 rounded px-4 py-1 w-full" />
                    </div>

                    <div className="flex justify-center items-center gap-5 p-5">
                        <button className="px-5 py-2 text-xs font-semibold uppercase bg-indigo-500 text-white rounded">Submit</button>
                        <button className="px-5 py-2 text-xs font-semibold uppercase bg-gray-100 text-gray-700 rounded">Back</button>
                    </div>
                </div>

            </div>
        </>
    );
}