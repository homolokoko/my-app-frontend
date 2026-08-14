/* eslint-disable react-hooks/rules-of-hooks */
"use client"; // Needed in Next.js if you’re using hooks

import { useState } from "react"; // ✅ Import useState
import Link from "next/link"

const sidebar = () => {
    const [showPageMenu, setShowPageMenu] = useState(false);
    const [showSaleMenu, setShowSaleMenu] = useState(false);
    const [showAuthMenu, setShowAuthMenu] = useState(false);
    return (
        <div className="h-screen p-7 transition-transform shadow divide-y space-y-5">
            <ul>
                <li><Link href="/overview" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-64">📊 Overview</Link></li>
                <li><Link href="/country/list" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-64">🌎 Country</Link></li>
                <li>
                    <button onClick={() => setShowPageMenu(!showPageMenu)} className="flex px-5 py-3 rounded hover:bg-gray-100 w-64 justify-between cursor-pointer">
                        <div>📄 Pages</div><span>⏷</span>
                    </button>
                    {showPageMenu && <ul className="pl-5">
                        <li><Link href="/pages/settings" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-full">⚙️ Settings</Link></li>
                        <li><Link href="/pages/kanban" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-full">🧮 Kanban</Link></li>
                        <li><Link href="/pages/calendar" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-full">📅 Calendar</Link></li>
                    </ul>}
                </li>
                <li>
                    <button onClick={() => setShowSaleMenu(!showSaleMenu)} className="flex px-5 py-3 rounded hover:bg-gray-100 w-64 justify-between cursor-pointer">
                        <div>📈 Sales</div><span>⏷</span>
                    </button>
                    {showSaleMenu && <ul className="pl-5">
                        <li><Link href="/sales/product" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-full">📦 Product</Link></li>
                        <li><Link href="/sales/billing" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-full">💲 Billing</Link></li>
                        <li><Link href="/sales/invoice" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-full">🧾 Invoice</Link></li>
                    </ul>}
                </li>
                <li><Link href="/message" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-64">📩 Message</Link></li>
                <li>
                    <button onClick={() => setShowAuthMenu(!showAuthMenu)} className="flex px-5 py-3 rounded hover:bg-gray-100 w-64 justify-between cursor-pointer">
                        <div>🪪 Authentication</div><span>⏷</span>
                    </button>
                    {showAuthMenu && <ul className="pl-5">
                        <li><Link href="/authentication/sign-in" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-full">➜] Sign In</Link></li>
                        <li><Link href="/authentication/sign-up" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-full">⤴︎] Sign Up</Link></li>
                        <li><Link href="/authentication/forget-password" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-full">🤷‍♂️ Forget Password</Link></li>
                    </ul>}
                </li>
            </ul>
            <ul>
                <li><Link href="/documents" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-64">📋 Documents</Link></li>
                <li><Link href="/#" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-64">🧩 Components</Link></li>
                <li><Link href="/helps" className="inline-block px-5 py-3 rounded hover:bg-gray-100 w-64">💡 Helps</Link></li>
            </ul>
        </div>
    )
}

export default sidebar
