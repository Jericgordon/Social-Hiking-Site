import { MongoClient } from "mongodb";

function mongoTrailConnector({
  dbName = "Social-hiking",
  collection_name = "trails",
  defaultUri = "mongodb://localhost:27017",
} = {}) {
  const me = {};
  me.debug = false;
  const URI = process.env.MONGODB_URI || defaultUri;

  const connectToTrails = () => {
    const client = new MongoClient(URI);
    const posts = client.db(dbName).collection(collection_name);

    return { client, posts };
  };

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
}

const connector = mongoTrailConnector();
export default connector;
