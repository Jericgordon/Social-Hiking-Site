import { MongoClient, ServerApiVersion } from "mongodb";

function mongoTrailConnector({
  dbName = "Social-Hiking",
  collection_name = "hikes",
  defaultUri = process.env.DATABASE_URI || "mongodb://localhost:27017",
} = {}) {
  const me = {};
  me.debug = true;
  const URI = process.env.DATABASE_URI || defaultUri;
  if (me.debug) {
    console.log(URI);
  }
  const connectToTrails = async () => {
    const client = new MongoClient(URI, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });
    try {
      await client.connect();
      await client.db("admin").command({ ping: 1 });
      console.log("connected!");
      const trails = await client.db(dbName).collection(collection_name);
      return { client, trails };
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  me.getTrails = async ({ query = {}, pageSize = 20, page = 0 } = {}) => {
    console.log("query", query);
    const { client, trails } = await connectToTrails();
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
