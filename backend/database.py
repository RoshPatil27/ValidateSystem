from pymongo import MongoClient

MONGO_URL = "mongodb://localhost:27017"
client = MongoClient(MONGO_URL)

db = client["validation_system"]   # database
users_collection = db["users"]     # collection
