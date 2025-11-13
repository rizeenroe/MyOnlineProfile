export default function Left() {
  return (
    <div className="h-full w-full p-8 border-r border-gray-200 flex justify-between flex-col items-center">
      
      {/* Website Logo */}
      <div className="mb-6 text-center text-5xl">
        <h1>Logo</h1>
      </div>

      {/* Navigation Menu */}
      <div className="text-2xl flex flex-col">
        <nav>
          <div className="">
            <a href="">
              <div className="">
                <h1>Notification</h1>
              </div>
            </a>
            <a href="">
              <div className="">
                <h1>Bookmarks</h1>
              </div>
            </a>
            <a href="">
              <div className="">
                <h1>Explore</h1>
              </div>
            </a>
            <a href="">
              <div className="">
                <h1>Guild</h1>
              </div>
            </a>
            <a href="">
              <div className="">
                <h1>Chat</h1>
              </div>
            </a>
            <a href="">
              <div className="">
                <h1>Setttings</h1>
              </div>
            </a>
          </div>
        </nav>
      </div>

      {/* User */}
      <div className="flex items-center mb-4">
        {/* Profile Picture Container */}
        <div className="relative w-20 h-20">
          <img
            src="/profile_no_pfp.png"
            alt="profile pic"
            className="w-full h-full rounded-full object-cover"
          />
      
          {/* Status Icon */}
          <img
            src="/status_online.png"
            alt="online status"
            className="absolute bottom-1 right-1 w-4 h-4"
          />
        </div>

        {/* Profile Info */}
        <div className="ml-4">
          <h2 className="text-lg font-semibold">Username</h2>
          <h3 className="text-sm text-gray-500">@handler</h3>
        </div>
      </div>
    </div>
  );
}