import UserList from "./userList";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-10">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        My Axios User List
      </h1>
      <UserList />
    </main>
  );
}
