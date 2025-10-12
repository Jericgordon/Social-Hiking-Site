import { MongoClient } from "mongodb";

function mongoPostConnector({
  dbName = "HikingSite",
  collection_name = "posts",
  defaultUri = "mongodb://localhost:27017",
} = {}) {
  const connector = {};
  connector.debug = false;
  const URI = process.env.MONGODB_URI || defaultUri;

  const connectToPosts = () => {
    const client = new MongoClient(URI);
    const posts = client.db(dbName).collection(collection_name);

    return { client, posts };
  };

  connector.getPosts = async ({ query = {}, pageSize = 20, page = 1 } = {}) => {
    const { client, posts } = connectToPosts();
    try {
      const data = await posts
        .find(query)
        .limit(pageSize)
        .skip(pageSize * page)
        .toArray();
      if (connector.debug) {
        console.log("Fetched posts from MongoDB", data);
      }
      return data;
    } catch (err) {
      console.error("Error fetching posts from MongoDB", err);
      throw err;
    } finally {
      await client.close();
    }
  };

  // No connectToTrails function

  // connector.getTrails = async ({
  //   query = {},
  //   pageSize = 20,
  //   page = 1,
  // } = {}) => {
  //   const { client, posts } = connectToTrails();
  //   try {
  //     const data = await posts
  //       .find(query)
  //       .limit(pageSize)
  //       .skip(pageSize * page)
  //       .toArray();
  //     if (me.debug) {
  //       console.log("Fetched trails from MongoDB", data);
  //     }
  //     return data;
  //   } catch (err) {
  //     console.error("Error fetching trails from MongoDB", err);
  //     throw err;
  //   } finally {
  //     await client.close();
  //   }
  // };

  return connector;
}

const myMongoDBPosts = mongoPostConnector();
export default myMongoDBPosts;
