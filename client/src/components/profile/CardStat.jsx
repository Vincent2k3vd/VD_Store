const CardStat = ({ icon, bg, value, label, sub, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm animate-pulse">
        <div className="flex items-center gap-5 mb-4">
          <div className={`w-12 h-12 bg-gray-200 rounded-xl`}></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded mb-2 w-24"></div>
            <div className="h-3 bg-gray-200 rounded w-16"></div>
          </div>
        </div>
        <div className="h-8 bg-gray-200 rounded w-20"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer border border-transparent hover:border-blue-100">
      <div className="flex items-center gap-5 mb-4">
        <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-gray-600 text-sm font-medium truncate">{label}</div>
          <div className="text-gray-400 text-xs mt-1 truncate">{sub}</div>
        </div>
      </div>
      
      <div className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors truncate">
        {value}
      </div>
    </div>
  );
};

export default CardStat;
