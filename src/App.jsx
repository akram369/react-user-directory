import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { fetchUsers } from "./services/api";
import UserCard from "./components/UserCard";
import ProfileModal from "./components/ProfileModal";
import SkeletonCard from "./components/SkeletonCard";

function App() {

  const { data: users = [], isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    staleTime: 1000 * 60 * 5
  });

  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState(1);

  const usersPerPage = 6;

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const lastIndex = page * usersPerPage;
  const firstIndex = lastIndex - usersPerPage;
  const currentUsers = filtered.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(filtered.length / usersPerPage);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  const sortUsers = () => {
    const sorted = [...filtered].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  };

  return (
    <div className={dark ? "app dark" : "app"}>

      <h1 className="title">Tericsoft User Directory</h1>

      <div className="controls">

        <input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={sortUsers}>Sort</button>

        <button onClick={() => setDark(!dark)}>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>

      </div>

      <div className="grid">

        {isLoading
          ? Array(6).fill().map((_, i) => <SkeletonCard key={i} />)
          : currentUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                openProfile={setSelectedUser}
              />
            ))}

      </div>

      <div className="pagination">

        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span>{page} / {totalPages}</span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

      </div>

      <ProfileModal
        user={selectedUser}
        close={() => setSelectedUser(null)}
      />

    </div>
  );
}

export default App;
