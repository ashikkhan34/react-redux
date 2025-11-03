import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUsers } from "../fetaures/Users/usersSlice";

const Home = () => {
  const dispatch = useDispatch();

  // 🔹 Redux store থেকে state নেওয়া
  const { users, loading, error } = useSelector((state) => state.users);

  // 🔹 Component load হলে API call করা
  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  // 🔹 loading অবস্থা
  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading users...</p>;
  }

  // 🔹 error অবস্থা
  if (error) {
    return <p style={{ color: "red" }}>Error: {error}</p>;
  }

  // 🔹 যদি data successfully আসে
  return (
    <div style={{ padding: "20px" }}>
      <h2>👥 User List</h2>
      <ul>
        {users?.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
