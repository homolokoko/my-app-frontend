export default async function page() {

    return (
        <>
            <div>

                <label htmlFor="">Name</label>
                <input type="text" className="border rounded px-4 py-1" />
                <label htmlFor="">Email</label>
                <input type="email" className="border rounded px-4 py-1" />
                <label htmlFor="">Password</label>
                <input type="password" className="border rounded px-4 py-1" />
                <label htmlFor="">Confirm Password</label>
                <input type="password" className="border rounded px-4 py-1" />

            </div>
        </>
    );
}