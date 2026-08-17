"use client"

import { useEffect, useState } from "react";

import { retrieve } from "@/app/services/user";
import { create } from "@/app/services/student";

const info = ({
    onStepChange,
    onStudentIdChange
}: {
    onStepChange: (param: string) => void,
    onStudentIdChange: (param: number) => void
}) => {

    const [user_id, setUser] = useState(0);
    const [kh_name, setKhName] = useState("");
    const [is_female, setGender] = useState(0);
    const [dob, setDoB] = useState("");

    const [users, getUsers] = useState([]);

    useEffect(() => {
        retrieve()
            .then(async (response) => { await getUsers(response.data) })
    }, []);

    const submit = () => {
        create({
            user_id: user_id,
            kh_name: kh_name,
            is_female: is_female,
            dob: dob
        }).then((response) => {
            if (response.status === 201) {
                onStepChange("relative");
                onStudentIdChange(response.data.id);
            }
        })
    }

    return (
        <>

            <div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    <div>
                        <label className="block" htmlFor="">User</label>
                        <select onChange={(e) => { setUser(e.target.value) }} className="border rounded px-4 py-2 w-full border-slate-300 text-xs">
                            <option selected disabled>Select User</option>
                            {users.map((i) => <option value={i.value} key={i.value}>{i.text}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block" htmlFor="">To Khmer</label>
                        <input type="text" onChange={(e) => { setKhName(e.target.value) }} className="border rounded px-4 py-2 w-full border-slate-300 text-xs" placeholder="Enter khmer name" />
                    </div>
                    <div>
                        <label className="block" htmlFor="">Gender</label>
                        <div className="flex xs:flex-col gap-4">
                            <div className="flex gap-4 items-center px-4 py-2 rounded border border-slate-300 text-xs">
                                <input onChange={(e) => { setGender(e.target.value) }} type="radio" id="gender_male" name="gender" value={0} className="w-4 h-4" />
                                <label htmlFor="gender_male">Male</label>
                            </div>
                            <div className="flex gap-4 items-center px-4 py-2 rounded border border-slate-300 text-xs">
                                <input onChange={(e) => { setGender(e.target.value) }} type="radio" id="gender_female" name="gender" value={1} className="w-4 h-4" />
                                <label htmlFor="gender_female">Female</label>
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="block" htmlFor="">Date of Birth</label>
                        <input onChange={(e) => { setDoB(e.target.value) }} type="date" className="border rounded px-4 py-2 w-full border-slate-300 text-xs" />
                    </div>
                </div>
                <div className="w-full p-5 flex justify-center">
                    <button onClick={() => { submit() }} className="px-4 py-2 shadow-inner bg-cyan-600 hover:bg-cyan-700 text-xs text-white font-semibold uppercase rounded">to relative</button>
                </div>
            </div>
        </>
    );
}
export default info;