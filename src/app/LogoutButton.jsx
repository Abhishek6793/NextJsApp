"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
    return (
        <div>
            <button
                onClick={() => signOut({ callbackUrl: "/signin" })}
                className="px-4 py-2 bg-red-500 text-white rounded"
            >
                Logout
            </button>
        </div>
    );
}