"use client"

import { useState } from "react";
import Info from "../create/info";
import Relative from "../create/relative";
import Address from "../create/address";

const page = () => {

    const [step, setStep] = useState("relative");
    const [studentId, setStudentId] = useState(2);

    const handleStepChange = (param: string) => setStep(param);
    const handleStudentIdChange = (param: number) => setStudentId(param);

    return (
        <>
            <div className="px-11 py-7">
                <div className="grid grid-cols-3 divide-x overflow-hidden rounded-t-lg border">
                    <div className={`text-center text-slate-600 uppercase ${step === "info" && "bg-cyan-600 text-white"}`}>Student Profile</div>
                    <div className={`text-center text-slate-600 uppercase ${step === "relative" && "bg-cyan-600 text-white"}`}>Student Relative</div>
                    <div className={`text-center text-slate-600 uppercase ${step === "address" && "bg-cyan-600 text-white"}`}>Student Address</div>
                </div>
                <div className="p-5 border rounded-b-lg">
                    {step === "info" && <Info onStepChange={handleStepChange} onStudentIdChange={handleStudentIdChange} />}
                    {step === "relative" && <Relative onStepChange={handleStepChange} studentId={studentId} />}
                    {step === "address" && <Address onStepChange={handleStepChange} />}
                </div>
            </div>
        </>
    );
}
export default page;