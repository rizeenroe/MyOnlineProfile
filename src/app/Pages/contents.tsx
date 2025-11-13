
export default function Contents() {
  const array = [
    { id: 1, content: 'Looking for guild that plays blah blah blah', createdBy: 'User1', createdAt: new Date()},
    { id: 2, content: 'Looking for players that plays blah blah blah', createdBy: 'User2', createdAt: new Date()},
    { id: 3, content: 'Looking for guild that plays blah blah blah', createdBy: 'User3', createdAt: new Date()},
  ];

  return (
    <div className="h-screen overflow-y-scroll scrollbar-hide bg-gray-50">
      <div className="bg-white divide-y divide-gray-200 shadow-sm">
        {array.map(post => (
          <div key={post.id} className="p-4">
            <p className="text-gray-800 font-semibold">{post.content}</p>
            <p className="text-sm text-gray-500">
              Posted by {post.createdBy} on {post.createdAt.toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}