import { MongoClient, ObjectId } from "mongodb";

function mongoPostConnector({
  dbName = "Social-Hiking",
  collection_name = "posts",
  defaultUri = process.env.DATABASE_URI || "mongodb://localhost:27017",
} = {}) {
  const me = {};
  me.debug = true;
  const URI = process.env.DATABASE_URI || defaultUri;

  const connectToPosts = () => {
    const client = new MongoClient(URI);
    const posts = client.db(dbName).collection(collection_name);

    return { client, posts };
  };

  me.getPosts = async ({ query = {}, pageSize = 20, page = 0} = {}) => {
    const { client, posts } = connectToPosts();
    console.log("getting posts with query",{});
    try {
      const data = await posts
        .find(query)
        .limit(pageSize)
        .skip(pageSize * page)
        .toArray();
      if (me.debug) {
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

  me.getSingleTrail = async (id) => {
    const { client, posts } = connectToPosts();
    try {
      const data = await posts.findOne({ "properties.OBJECTID": id });
      if (me.debug) {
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

  me.addPost = async (postData) => {
    const { client, posts } = connectToPosts();
    try {
      console.log(postData);
      if (postData.trailid > 0 && postData.trailid <= 1133) {
        const trail = await me.getSingleTrail(postData.trailid);
        console.log(trail);
        postData.xcor = trail.geometry.coordinates[0][0];
        postData.ycor = trail.geometry.coordinates[0][1];
      }
      await posts.insertOne(postData);
      return;
    } catch (err) {
      console.error("Error fetching posts from MongoDB", err);
      throw err;
    } finally {
      await client.close();
    }
  };

  me.deletePost = async (postId) => {
    const { client, posts } = connectToPosts();
    try {
      console.log("deleting", postId);

      await posts.deleteOne({ _id: new ObjectId(postId) });
      return;
    } catch (err) {
      console.error("Error fetching posts from MongoDB", err);
      throw err;
    } finally {
      await client.close();
    }
  };

  me.updatePost = async (postId, replacement) => {
    const { client, posts } = connectToPosts();
    try {
      console.log("replacing", postId);

      await posts.findOneAndReplace({ _id: new ObjectId(postId) }, replacement);
      return;
    } catch (err) {
      console.error("Error fetching posts from MongoDB", err);
      throw err;
    } finally {
      await client.close();
    }
  };

  return me;
}

const myMongoDBPosts = mongoPostConnector();
export default myMongoDBPosts;
