import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import UserCard from "./userCard";
import ErrorMessage from "./ErrorMessage";

const DashBoard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    console.log("fetching users...");

    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        await new Promise((re) => setTimeout(re, 2000)); //force delay of 2sec to show loader is working
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users ",
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          console.log(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();

    return () => {
      controller.abort();
      console.log("Cleanup ran");
    };
  }, [refresh]);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Data Dashboard</h1>
        <button onClick={() => setRefresh((prev) => !prev)}>
          Refresh Data
        </button>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <div className="grid">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};
export default DashBoard;