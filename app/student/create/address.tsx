const address = ({ onStepChange }: { onStepChange: (param: string) => void }) => {
    return (
        <>
            <button onClick={() => { onStepChange("info") }} className="px-4 py-2 shadow-inner bg-slate-200 text-xs font-semibold uppercase">To Info</button>
        </>
    );
}
export default address;