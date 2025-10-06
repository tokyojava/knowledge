"use client";
import { useCallback, useRef } from "react";

export default function LoginPage() {
    const nameRef = useRef<HTMLInputElement>(null);
    const login = useCallback(async () => {
        const name = nameRef.current?.value;
        if (name) {
            const result = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: name })
            });
            if (result.ok) {
                const params = new URLSearchParams(window.location.search);
                const from = params.get('from') || '/notes';
                window.location.href = from;
            } else {
                const data = await result.json();
                alert('Login failed: ' + data.error);
            }
        }
    }, []);

    return (
        <div>
            <h1>Login Page</h1>
            <input ref={nameRef} type="text" name="username" placeholder="Username" required />
            <button onClick={login} type="submit">Login</button>
        </div>
    );
}