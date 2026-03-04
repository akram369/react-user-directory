import { motion } from "framer-motion";

function UserCard({ user, favorites, toggleFavorite, openProfile }) {

  const isFav = favorites.includes(user.id);

  return (
    <motion.div
      className="card"
      whileHover={{ scale: 1.05 }}
      onClick={() => openProfile(user)}
    >

      <img
        src={`https://ui-avatars.com/api/?name=${user.name}&background=5f6cff&color=fff`}
        alt={user.name}
        className="avatar"
      />

      <h3>{user.name}</h3>

      <p>{user.email}</p>

      <div className="meta">
        <span>🏢 {user.company.name}</span>
        <span>📍 {user.address.city}</span>
      </div>

      <button
        className="fav"
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(user.id);
        }}
      >
        {isFav ? "⭐" : "☆"}
      </button>

    </motion.div>
  );
}

export default UserCard;