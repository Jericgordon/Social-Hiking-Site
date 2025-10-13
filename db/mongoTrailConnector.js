import { MongoClient } from "mongodb";

function mongoTrailConnector({
  dbName = "Social-hiking",
  collection_name = "hikes",
  defaultUri = process.env.DEFAULT_URI || "mongodb://localhost:27017",
} = {}) {
  const me = {};
  me.debug = false;
  const URI = process.env.MONGODB_URI || defaultUri;

  const connectToTrails = () => {
    const client = new MongoClient(URI);
    const trails = client.db(dbName).collection(collection_name);

    return { client, trails };
  };

  me.getTrails = async ({ query = {}, pageSize = 20, page = 0 } = {}) => {
    console.log(query);
    const { client, trails } = connectToTrails();
    try {
      const data = await trails
        .find(query)
        .limit(pageSize)
        .skip(pageSize * page)
        .toArray();
      if (me.debug) {
        console.log("Fetched trails from MongoDB", data);
      }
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
