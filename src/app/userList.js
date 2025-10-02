"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function UserList() {
  const [listOfUsers, setListOfUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const api = "https://jsonplaceholder.typicode.com/users";

  useEffect(() => {
    let isMounted = true;

    axios
      .get(api)
      .then((response) => {
        if (isMounted) {
          setListOfUsers(response.data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || "Failed to fetch users");
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading)
    return <p className="text-center text-blue-600">Loading users...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Users from JSONPlaceholder
      </h2>
      <ul className="space-y-4">
        {listOfUsers.map((user) => (
          <li
            key={user.id}
            className="bg-white shadow rounded-lg p-4 border hover:shadow-md transition"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold text-lg">{user.name}</span>
              <span className="text-gray-500">@{user.username}</span>
            </div>
            <p className="text-gray-700">{user.email}</p>
            <p className="text-sm text-gray-500">
              Company: {user.company?.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
