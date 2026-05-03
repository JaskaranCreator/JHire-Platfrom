import { useUser } from "@clerk/clerk-react";
import { useEffect } from "react";
import axios from "axios";

const SyncUser = () => {
  const { user } = useUser();

  useEffect(() => {
    const saveUser = async () => {
      try {
        if (user) {
          await axios.post("http://localhost:3000/api/users/sync", user);
          console.log("User synced to MongoDB");
        }
      } catch (error) {
        console.log("Sync failed", error);
      }
    };

    saveUser();
  }, [user]);

  return null;
};

export default SyncUser;