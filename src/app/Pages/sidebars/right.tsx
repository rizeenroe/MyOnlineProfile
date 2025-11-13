export default function Right() {
  return (
    <div className="h-full w-full p-11 text-center flex justify-between flex-col items-center">
        {/* Events */}
        <div className="block">
            <h1 className="text-lg">Events</h1>
            <div className="text-gray-400 space-y-2">
                <div className="block">
                    <h2>Raid</h2>
                </div>
                <div className="block">
                    <h2>Meeting</h2>
                </div>
                <div className="block">
                    <h2>Break</h2>
                </div>
            </div>
        </div>

        {/* Suggestions */}
        <div className="">
            <h1>Suggestions</h1>
            <div className="text-gray-400">
                <div className="block">
                    <h2>Friend 1</h2>
                </div>
                <div className="block">
                    <h2>Friend 2</h2>
                </div>
                <div className="block">
                    <h2>Friend 3</h2>
                </div>
            </div>
        </div>

        {/* Messages */}
        <div className="">
            <h1>Recent Activities</h1>
            <div className="text-gray-400">
                <div className="block">
                    <h2>Visited 1</h2>
                </div>
                <div className="block">
                    <h2>Friend 1</h2>
                </div>
                <div className="block">
                    <h2>Guild 1</h2>
                </div>
            </div>
        </div>
    </div>
  );
}