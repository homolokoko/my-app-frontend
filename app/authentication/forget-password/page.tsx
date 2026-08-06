export default async function page() {

    let emailChecked: boolean = true;
    let passwordChecked: boolean = false;
    let verifyChecked: boolean = false;

    return (
        <>
            <div className="px-7 py-5 flex w-full justify-center">
                <div className="space-y-4 p-5 rounded shadow-sm pt-10 w-96">
                    <ol className="flex items-center w-full gap-5">
                        <li className={`flex w-full items-center text-fg-brand after:content-[''] ${emailChecked ? 'text-green-500' : ''} after:w-full after:h-1 after:border-b after:border-brand-subtle after:border-4 after:inline-block after:ms-4 after:rounded-full text-3xl`}>✉</li>
                        <li className={`flex w-full items-center after:content-[''] ${passwordChecked ? 'text-green-500' : ''} after:w-full after:h-1 after:border-b after:border-default after:border-4 after:inline-block  after:ms-4 after:rounded-full text-3xl`}>🔒︎</li>
                        <li className={`flex items-center w-full text-3xl ${verifyChecked ? 'text-green-500' : ''}`}>🗹</li>
                    </ol>
                </div>
            </div>
        </>
    );
}