import Image from "next/image";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-screen" style={{background: 'linear-gradient(135deg, #f5f1eb 0%, #ede7dd 25%, #e8ddd0 50%, #ddd0c0 75%, #d4c4b0 100%)'}}>
      <Navbar />
      
      {/* Main Content */}
      <div className="ml-32 flex-1 p-4">
        {/* Search Bar */}
        <div className="mb-4">
          <div className="bg-white/70 backdrop-blur-lg rounded-lg px-4 py-2 shadow-lg border border-white/30 max-w-md drop-shadow-lg">
            <div className="flex items-center space-x-3">
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                placeholder="Search for your music home" 
                className="bg-transparent flex-1 outline-none text-gray-700 placeholder-gray-500 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Groups Section */}
          <div className="bg-white/60 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-white/40 drop-shadow-xl">
            <h2 className="text-lg font-bold text-gray-800 mb-3 border-b border-gray-200/60 pb-2">Groups</h2>
            
            <div className="space-y-3">
              {/* the szlers */}
              <div className="flex items-center space-x-3 p-2 rounded-lg bg-white/30 backdrop-blur-md shadow-lg hover:bg-white/50 transition-all hover:shadow-xl">
                <div className="w-10 h-10 rounded-full overflow-hidden shadow-lg">
                  <div className="w-full h-full bg-gradient-to-br from-pink-400 to-purple-500"></div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-sm">the szlers</h3>
                </div>
                <button className="px-3 py-1 bg-gray-800/90 backdrop-blur-sm text-white rounded-full text-xs hover:bg-gray-700 transition-colors shadow-lg hover:shadow-xl">
                  join now
                </button>
              </div>

              {/* Frank Ocean */}
              <div className="flex items-center space-x-3 p-2 rounded-lg bg-white/30 backdrop-blur-md shadow-lg hover:bg-white/50 transition-all hover:shadow-xl">
                <div className="w-10 h-10 rounded-full overflow-hidden shadow-lg">
                  <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-500"></div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-sm">Frank Ocean</h3>
                </div>
                <button className="px-3 py-1 bg-gray-800/90 backdrop-blur-sm text-white rounded-full text-xs hover:bg-gray-700 transition-colors shadow-lg hover:shadow-xl">
                  join now
                </button>
              </div>
            </div>

            {/* Recommended Communities */}
            <div className="mt-6">
              <h3 className="font-semibold text-gray-800 mb-3 border-b border-gray-200/60 pb-2 text-sm">Recommended Communities</h3>
              
              <div className="space-y-2">
                {/* SZA Community */}
                <div className="flex items-center space-x-3 p-2 rounded-lg bg-white/20 backdrop-blur-md shadow-md hover:bg-white/40 transition-all hover:shadow-lg">
                  <div className="w-8 h-8 rounded-full overflow-hidden shadow-md">
                    <div className="w-full h-full bg-gradient-to-br from-pink-400 to-purple-500"></div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800 text-sm">sza</h4>
                  </div>
                  <button className="px-2 py-1 bg-gray-700/90 backdrop-blur-sm text-white rounded-full text-xs hover:bg-gray-600 transition-colors shadow-md hover:shadow-lg">
                    join  community
                  </button>
                </div>

                {/* Frank Ocean Community */}
                <div className="flex items-center space-x-3 p-2 rounded-lg bg-white/20 backdrop-blur-md shadow-md hover:bg-white/40 transition-all hover:shadow-lg">
                  <div className="w-8 h-8 rounded-full overflow-hidden shadow-md">
                    <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-500"></div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800 text-sm">Frank Ocean</h4>
                  </div>
                  <button className="px-2 py-1 bg-gray-700/90 backdrop-blur-sm text-white rounded-full text-xs hover:bg-gray-600 transition-colors shadow-md hover:shadow-lg">
                    join community
                  </button>
                </div>

                {/* auri Community */}
                <div className="flex items-center space-x-3 p-2 rounded-lg bg-white/20 backdrop-blur-md shadow-md hover:bg-white/40 transition-all hover:shadow-lg">
                  <div className="w-8 h-8 rounded-full overflow-hidden shadow-md">
                    <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500"></div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800 text-sm">auri</h4>
                  </div>
                  <button className="px-2 py-1 bg-gray-700/90 backdrop-blur-sm text-white rounded-full text-xs hover:bg-gray-600 transition-colors shadow-md hover:shadow-lg">
                    join community
                  </button>
                </div>

                {/* sza Community (duplicate) */}
                <div className="flex items-center space-x-3 p-2 rounded-lg bg-white/20 backdrop-blur-md shadow-md hover:bg-white/40 transition-all hover:shadow-lg">
                  <div className="w-8 h-8 rounded-full overflow-hidden shadow-md">
                    <div className="w-full h-full bg-gradient-to-br from-pink-400 to-purple-500"></div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800 text-sm">sza</h4>
                  </div>
                  <button className="px-2 py-1 bg-gray-700/90 backdrop-blur-sm text-white rounded-full text-xs hover:bg-gray-600 transition-colors shadow-md hover:shadow-lg">
                    join community
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Section */}
          <div className="bg-white/60 backdrop-blur-xl rounded-xl shadow-2xl border border-white/40 flex flex-col drop-shadow-xl">
            {/* Chat Header */}
            <div className="p-3 border-b border-gray-200/50 bg-white/20 backdrop-blur-lg rounded-t-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-800">Steve Lacy Community</h2>
                <button className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-white/30 transition-all">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-3 space-y-3">
              {/* Ellen's message */}
              <div className="flex items-start space-x-2">
                <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 shadow-lg">
                  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-600 mb-1">Ellen</p>
                  <div className="relative w-[126px] h-[31px] flex-shrink-0">
                    <svg 
                      width="126" 
                      height="31" 
                      viewBox="0 0 129 33" 
                      className="absolute inset-0 w-full h-full"
                    >
                      <path 
                        d="M128 1H2L22.1012 13.4756L19.6498 32H128V1Z" 
                        fill="#E4EDFF" 
                        stroke="#000" 
                        strokeWidth="1"
                      />
                    </svg>
                    <div className="relative z-10 p-2 pl-6 pr-4 h-full flex items-center">
                      <p className="text-gray-800 text-xs leading-tight">Hey everyone!</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cameron's message */}
              <div className="flex items-start space-x-2 justify-end">
                <div className="flex-1 flex flex-col items-end">
                  <p className="text-xs text-gray-600 mb-1">Cameron</p>
                  <div className="relative w-[126px] h-[31px] flex-shrink-0">
                    <svg 
                      width="126" 
                      height="31" 
                      viewBox="0 0 129 33" 
                      className="absolute inset-0 w-full h-full transform scale-x-[-1]"
                    >
                      <path 
                        d="M128 1H2L22.1012 13.4756L19.6498 32H128V1Z" 
                        fill="#3B82F6" 
                        stroke="#000" 
                        strokeWidth="1"
                      />
                    </svg>
                    <div className="relative z-10 p-2 pl-4 pr-6 h-full flex items-center">
                      <p className="text-white text-xs leading-tight">Dark Red! 🎸</p>
                    </div>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 shadow-lg">
                  <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500"></div>
                </div>
              </div>

              {/* Samantha's message */}
              <div className="flex items-start space-x-2">
                <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 shadow-lg">
                  <div className="w-full h-full bg-gradient-to-br from-pink-400 to-purple-500"></div>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-600 mb-1">Samantha</p>
                  <div className="relative w-[126px] h-[31px] flex-shrink-0">
                    <svg 
                      width="126" 
                      height="31" 
                      viewBox="0 0 129 33" 
                      className="absolute inset-0 w-full h-full"
                    >
                      <path 
                        d="M128 1H2L22.1012 13.4756L19.6498 32H128V1Z" 
                        fill="#E4EDFF" 
                        stroke="#000" 
                        strokeWidth="1"
                      />
                    </svg>
                    <div className="relative z-10 p-2 pl-6 pr-4 h-full flex items-center">
                      <p className="text-gray-800 text-xs leading-tight">Bad Habit!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="p-3 border-t border-gray-200/50 bg-white/20 backdrop-blur-lg rounded-b-xl">
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-xl rounded-lg px-3 py-2 shadow-lg border border-white/40">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
                <input 
                  type="text" 
                  placeholder="Type your message here..." 
                  className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500 text-xs"
                />
                <div className="flex items-center space-x-1">
                  <button className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-white/30 transition-all shadow-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.5a2.5 2.5 0 011.414.586l.775.775a2.5 2.5 0 001.414.586H16M6 9V5a1 1 0 011-1h3a1 1 0 011 1v4M6 9H3m3 0v10a1 1 0 001 1h12a1 1 0 001-1V9M9 21V9" />
                    </svg>
                  </button>
                  <button className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-white/30 transition-all shadow-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                  <button className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-white/30 transition-all shadow-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
