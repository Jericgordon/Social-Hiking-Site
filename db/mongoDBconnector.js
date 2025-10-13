import { MongoClient } from "mongodb";

function mongoHikeConnector({
  DB_NAME = "HikingSite",
  COLLECTION_NAME = hikes,
  DEFAULT_URI = process.env.DEFAULT_URI || "mongodb://localhost:27017",
} = {}) {
  const connector = {};
  const URI = process.env.MONGODB_URI || DEFAULT_URI;

  connector.connect = () => {
    const client = new MongoClient(URI);
    const hikes = client.db(DB_NAME).collection(COLLECTION_NAME);
    return { client, hikes };
  };

  connector.getHikes = async ({ query = {} }) => {
    const { client, hikes } = connector.connect();
    try {
      await hikes.find(query).toArray();
    } catch (err) {
      console.error("Error fetching records");
    } finally {
      client.close();
    }
    return hikes;
  };
  return connector;
}

const myMongoDBHikes = mongoHikeConnector();
export default myMongoDBHikes;
