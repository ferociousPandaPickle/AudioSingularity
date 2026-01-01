import { useEffect, useState } from "react";
import Button from "../Button"

function AuthLogin(){
    const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
    const redirectLink = 'http://127.0.0.1:8080';
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [topTracks, setTopTracks] = useState([]);

    const generateRandomString = (length) =>{
        const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const values = crypto.getRandomValues(new Uint8Array(length));
        return values.reduce((acc,x) => acc + possible[x % possible.length], "");
    }
    const codeVerifier = generateRandomString(64);

    const sha256 = async (plain) =>{
        const encoder = new TextEncoder();
        const data = encoder.encode(plain);
        return window.crypto.subtle.digest('SHA-256', data)
    }

    const base64encode = (input) => {
        return btoa(String.fromCharCode(...new Uint8Array(input)))
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
    }

    const getAuthCode = async () =>{
        const hashed = await sha256(codeVerifier);
        const codeChallenge = base64encode(hashed);

        const scope = 'user-read-private user-read-email user-top-read';
        const authUrl = new URL("https://accounts.spotify.com/authorize");

        window.localStorage.setItem('code_verifier', codeVerifier);

        const params = {
            response_type: 'code',
            client_id: clientId,
            scope,
            code_challenge_method: 'S256',
            code_challenge: codeChallenge,
            redirect_uri: redirectLink,
        }
        authUrl.search = new URLSearchParams(params).toString();
        window.location.href = authUrl.toString();
    }
    
    const getAccessToken = async code => {
        const codeVerifier = localStorage.getItem('code_verifier');
        const url = "https://accounts.spotify.com/api/token";
        const payload = {
            method: 'POST',
            headers:{
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                client_id: clientId,
                grant_type: 'authorization_code',
                code,
                redirect_uri: redirectLink,
                code_verifier: codeVerifier,
            }),
        }
        
        const body = await fetch(url,payload);
        const response = await body.json();

        localStorage.setItem('access_token', response.access_token);
    }

    

    //this is used to get the code once not every render
    useEffect(() => {

        const urlParams = new URLSearchParams(window.location.search);
        let code = urlParams.get('code');

        if(code){
            // getAccessToken(code).then(() => setIsLoggedIn(true));

            getAccessToken(code).then(async () => {
                setIsLoggedIn(true);
                const token = localStorage.getItem("access_token");
                const res = await fetch("https://api.spotify.com/v1/me/top/tracks?limit=10", {
                    headers: {Authorization: "Bearer " + token},
                });
                const data = await res.json();
                setTopTracks(data.items || []);
            });
            window.history.replaceState({}, document.title, '/');
        } else{
            localStorage.removeItem('access_token');
            localStorage.removeItem('code_verifier');
            setIsLoggedIn(false);
        }
    }, []);

    return (
    <>
        {!isLoggedIn ? (
        <Button onClick={getAuthCode}>Login with Spotify</Button>
        ) : (
        <div className="flex min-h-screen items-center justify-center p-6">
            <div className="max-w-xl w-full rounded-2xl border border-emerald-500/30 bg-zinc-950 p-5 text-zinc-100 shadow-lg">
            <h3 className="mb-4 text-xl font-semibold text-emerald-400">
                Top Tracks
            </h3>

            <ul className="space-y-2">
                {topTracks.map((t) => (
                <li
                    key={t.id}
                    className="flex items-center justify-between rounded-xl bg-zinc-900/70 px-4 py-3 ring-1 ring-emerald-500/15 hover:ring-emerald-500/35"
                >
                    <span className="font-medium text-emerald-200">{t.name}</span>
                    <span className="text-sm text-zinc-400">{t.artists[0]?.name}</span>
                </li>
                ))}
            </ul>
            </div>
        </div>
        )}
    </>
    );
}

export default AuthLogin