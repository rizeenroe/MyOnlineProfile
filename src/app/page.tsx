import Contents from "./Pages/contents";
import Post from "./Pages/post";
import Left from "./Pages/sidebars/left";
import Right from "./Pages/sidebars/right";

export default function Home() {
  return (
    <div className="flex h-screen">
      {/* Left Sidebar*/}
      <aside className="w-1/4 h-full border-r border-gray-200">
  <Left />
</aside>
      <main className="flex-1 overflow-y-auto p-4 overflow-scroll scrollbar-hide">
        <Post />
        <Contents />
      </main>

      {/* Right Sidebar */}
      <aside className="w-1/4 p-4 border-l border-gray-200">
        {/* Right Sidebar Content */}
        <Right />
      </aside>
    </div>
  );
}
