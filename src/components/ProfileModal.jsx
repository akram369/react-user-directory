import { motion } from "framer-motion";

function ProfileModal({ user, close }) {

  if (!user) return null;

  return (
    <div className="modalOverlay" onClick={close}>

      <motion.div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >

        <h2>{user.name}</h2>

        <p>📧 {user.email}</p>
        <p>📞 {user.phone}</p>
        <p>🌐 {user.website}</p>

        <p>🏢 {user.company.name}</p>
        <p>📍 {user.address.city}</p>

        <button onClick={close}>Close</button>

      </motion.div>

    </div>
  );
}

export default ProfileModal;