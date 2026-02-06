const Logo = ({ className = "", showTagline = true }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 mr-4 border border-white/20">
        <img 
          src="/Satyam Plast.png" 
          alt="Satyam Plast" 
          className="h-10 w-10 object-contain"
        />
      </div>
      <div className="flex flex-col">
        <div className="text-white font-bold text-xl tracking-wide">
          Satyam Plast
        </div>
        {showTagline && (
          <span className="text-xs text-primary-300 font-medium hidden sm:inline">
            PREMIUM PRODUCTS
          </span>
        )}
      </div>
    </div>
  )
}

export default Logo