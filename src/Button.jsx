function Button({children, onClick}){
    return(
        <button onClick={onClick} className="bg-[#1DB954] shadow-xl shadow-green-500/50 
        rounded-xl p-4 mt-2 text-center w-fit cursor-pointer mb-2 block mx-auto font-extrabold text-gray-100
        drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] tracking-tight text-lg sm:text-xl md:text-2xl">
            {children}
        </button>
    )
}

export default Button