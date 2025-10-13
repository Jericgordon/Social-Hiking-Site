import { MongoClient } from "mongodb";

function mongoUserConnector({
  dbName = "HikingSite",
  collection_name = "users",
  defaultUri = "mongodb://localhost:27017",
} = {}) {
  const connector = {};
  const URI = process.env.MONGODB_URI || defaultUri;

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
      const user = await users.findOne({
        display_name: display_name,
        email: email,
        password: password,
      });

      // if user found
      if (user) {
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
        }
      }
    } catch (err) {
      console.error("Error logging in", err);
      throw err;
    } finally {
      await client.close();
    }
  };

  connector.signup = async (display_name, email, password) => {
    const { client, users } = connect();
    try {
      const allUsers = await connector.getUsers();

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
      throw err;
    } finally {
      await client.close();
    }
  };

  return connector;
}

const myMongoDBUsers = mongoUserConnector();
export default myMongoDBUsers;
