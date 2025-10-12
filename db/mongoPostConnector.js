import { MongoClient } from "mongodb";

function mongoPostConnector({
  dbName = "HikingSite",
  collection_name = "posts",
  defaultUri = "mongodb://localhost:27017",
} = {}) {
<<<<<<< HEAD:db/myMongoDB.js
  const me = {};
  me.debug = false;
=======
  const connector = {};
>>>>>>> e9c34fbcf7633e3ef53d9bb0ae1a4d8f6126bf1f:db/mongoPostConnector.js
  const URI = process.env.MONGODB_URI || defaultUri;

  const connectToPosts = () => {
    const client = new MongoClient(URI);
    const posts = client.db(dbName).collection(collection_name);

    return { client, posts };
  };

<<<<<<< HEAD:db/myMongoDB.js
  const connectToTrails = () => {
    const client = new MongoClient(URI);
    const posts = client.db("Social-hiking").collection("hikes");

    return { client, posts };
  };

  me.getPosts = async ({ query = {}, pageSize = 20, page = 1 } = {}) => {
    const { client, posts } = connectToPosts();
=======
  connector.getPosts = async ({ query = {}, pageSize = 20, page = 1 } = {}) => {
    const { client, posts } = connect();
>>>>>>> e9c34fbcf7633e3ef53d9bb0ae1a4d8f6126bf1f:db/mongoPostConnector.js
    try {
      const data = await posts
        .find(query)
        .limit(pageSize)
        .skip(pageSize * page)
        .toArray();
      if (me.debug) {console.log("Fetched posts from MongoDB", data)}
      return data;
    } catch (err) {
      console.error("Error fetching posts from MongoDB", err);
      throw err;
    } finally {
      await client.close();
    }
  };
<<<<<<< HEAD:db/myMongoDB.js

  me.getTrails = async ({ query = {}, pageSize = 20, page = 1 } = {}) => {
    const { client, posts } = connectToTrails();
    try {
      const data = await posts
        .find(query)
        .limit(pageSize)
        .skip(pageSize * page)
        .toArray();
      if (me.debug) {console.log("Fetched trails from MongoDB", data);}
      return data;
    } catch (err) {
      console.error("Error fetching trails from MongoDB", err);
      throw err;
    } finally {
      await client.close();
    }
  };
  return me; 
=======
  return connector;
>>>>>>> e9c34fbcf7633e3ef53d9bb0ae1a4d8f6126bf1f:db/mongoPostConnector.js
}

const myMongoDBPosts = mongoPostConnector();
export default myMongoDBPosts;
