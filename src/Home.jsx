import AuthLogin from "./Functions/AuthLogin"

function Home(){
    return(
        <div className="bg-[#191414] min-h-screen p-8">
            <div className="bg-[#1DB954] shadow-xl shadow-green-500/50 rounded-xl p-4 mb-2 text-center">
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-gray-100 drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)] tracking-tight">
                    Audio Singularity
                </h1>
            </div>
            <div className="bg-[#1c1c1c] rounded-xl p-4 shadow-xl shadow-green-500/50 ">
                <p className="text-white text-[14px] text-center">
                    Audio Singularity analyzes your Spotify listening habits, showing your top tracks, artists, and listening trends in a sleek, interactive dashboard
                </p>
            </div>
            <AuthLogin/>
            
        </div>
    )
}
export default Home