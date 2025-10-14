import { MongoClient } from "mongodb";

function mongoUserConnector({
  dbName = "Social-Hiking",
  collection_name = "users",
  defaultUri = process.env.DATABASE_URI || "mongodb://localhost:27017",
} = {}) {
  const connector = {};
  const URI = process.env.DATABASE_URI || defaultUri;

  const connect = () => {
    const client = new MongoClient(URI);
    const users = client.db(dbName).collection(collection_name);
    return { client, users };
  };

  connector.getUsers = async ({ query = {} } = {}) => {
    const { client, users } = connect();
    try {
      const data = await users.find(query).toArray();
      console.log("Fetched users from MongoDB", data);
      return data;
    } catch (err) {
      console.error("Error fetching users from MongoDB", err);
      throw err;
    } finally {
      await client.close();
    }
  };

  connector.loginUser = async (display_name, email, password) => {
    const { client, users } = connect();
    try {
      if (!display_name || !display_name?.trim()) {
        return {
          success: false,
          message: "Please enter a display name",
        };
      }
      const user = await users.findOne({
        display_name: display_name,
        email: email,
        password: password,
      });

      // if user found
      if (user && display_name && email && password) {
        if (user.password !== password) {
          return {
            success: false,
            message: "Incorrect password",
          };
        }
        if (user.email !== email) {
          return {
            success: false,
            message: "Email does not match",
          };
        }
        return {
          success: true,
          username: user.display_name,
        };
      } else {
        console.log("User not found, creating new account...");
        const signup = await connector.signup(display_name, email, password);

        if (signup.success) {
          return {
            success: true,
            username: display_name,
          };
        } else {
          return {
            success: false,
            message: "Display name already taken",
          };
        }
      }
    } catch (err) {
      console.error("Error logging in", err);
      return {
        success: false,
        message: "Error logging in",
      };
    } finally {
      await client.close();
    }
  };

  connector.signup = async (display_name, email, password) => {
    const { client, users } = connect();
    try {
      const allUsers = await connector.getUsers();
      if (!display_name) {
        return {
          success: false,
          message: "Please enter a display name",
        };
      }

      for (let i = 0; i < allUsers.length; i++) {
        if (allUsers[i].display_name == display_name) {
          return {
            success: false,
            message: "User already exists!",
          };
        }
      }
      const newUser = {
        display_name: display_name,
        email: email,
        password: password,
      };
      await users.insertOne(newUser);

      return {
        success: true,
        message: "User created!!",
      };
    } catch (err) {
      console.error("Error signing up", err);
      return {
        success: false,
        message: "Error signing up",
      };
    } finally {
      await client.close();
    }
  };

  connector.updateUserProfile = async (
    currentName,
    newName,
    newEmail,
    newPassword
  ) => {
    const { client, users } = connect();
    try {
      const user = await users.findOne({ display_name: currentName });
      console.log("Current user:", user);
      if (!user) {
        return { success: false, message: "User not logged in" };
      }

      // if new name is already taken
      if (newName && newName !== currentName) {
        const user = await users.findOne({ display_name: newName });
        if (user) {
          return {
            success: false,
            message: "Display name already taken",
          };
        }
      }

      console.log("Updating user:", currentName, "with:", {
        newName,
        newEmail,
        newPassword,
      });

      const updatedUser = {
        ...user,
        display_name: newName || user.display_name,
        email: newEmail || user.email,
        password: newPassword || user.password,
      };
      console.log("updatedUser data: ", updatedUser);

      const result = await users.replaceOne(
        { display_name: currentName },
        updatedUser
      );

      if (result.modifiedCount > 0) {
        console.log("User updated successfully");
        return {
          success: true,
          message: "User updated successfully",
        }
      } else {
        console.log("No changes made to the user");
        return {
          success: true,
          message: "No changes made to the user",
        }
      }
    } catch (err) {
      console.error("Error updating user profile", err);
      return { success: false, message: "Error updating profile" };
    } finally {
      await client.close();
    }
  };

  connector.deleteUser = async (currentName) => {
    const { client, users } = connect();
    try {
      const user = await users.findOne({ display_name: currentName });
      if (!user) {
        return { success: false, message: "User not found" };
      }
      await users.deleteOne({ display_name: currentName });
      const deletedUser = await users.findOne({ display_name: currentName });
      if (!deletedUser) {
        return {
          success: true,
          message: "User deleted successfully",
        };
      }
      return { success: false, message: "Failed to delete user" };
    } catch (error) {
      return { success: false, message: "Error deleting profile" };
    } finally {
      await client.close();
    }
  };

  return connector;
}

const myMongoDBUsers = mongoUserConnector();
export default myMongoDBUsers;
