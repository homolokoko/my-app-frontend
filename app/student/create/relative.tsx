import { useState } from "react"

const relative = ({
    onStepChange,
    studentId
}: {
    onStepChange: (param: string) => void
}) => {

    let relative: [] = [];

    const [form, setForm] = useState({
        user_relative_id: null,
        user_occupation_id: null,
        name: null,
        primary_phone_number: '',
        secondary_phone_number: '',
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name: value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    const addRelative = async () => {
        relative.push(form);
        console.log('relative', relative);
    }

    return (
        <>
            <div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    <div>
                        <label className="block text-xs font-semibold uppercase" htmlFor="">Who is He/She ?</label>
                        <input type="text" onChange={(e) => { }} className="border rounded px-4 py-2 w-full border-slate-300 text-xs" placeholder="Enter khmer name" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase" htmlFor="">What He/She do ?</label>
                        <input type="text" onChange={(e) => { }} className="border rounded px-4 py-2 w-full border-slate-300 text-xs" placeholder="Enter khmer name" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase" htmlFor="">What He/She Main Phone Number ?</label>
                        <input type="number" name="primary_phone_number" value={form.primary_phone_number} onChange={handleChange} className="border rounded px-4 py-2 w-full border-slate-300 text-xs" placeholder="Enter khmer name" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase" htmlFor="">What He/She Minor Phone Number ?</label>
                        <input type="number" name="secondary_phone_number" value={form.secondary_phone_number} onChange={handleChange} className="border rounded px-4 py-2 w-full border-slate-300 text-xs" placeholder="Enter khmer name" />
                    </div>
                </div>
                <div className="w-full p-5 flex justify-center">
                    <button onClick={() => { addRelative() }} className="px-4 py-2 shadow-inner bg-cyan-600 hover:bg-cyan-700 text-xs text-white font-semibold uppercase rounded">to relative</button>
                </div>
            </div>
        </>
    );
}
export default relative;