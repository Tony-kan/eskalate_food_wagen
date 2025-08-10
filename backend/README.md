# Approach # : 

### Testing the API Endpoints

Open your terminal and run the following commands one by one. I've added comments to explain what each command does.

#### 1. Health Check

First, let's make sure the server is responding at all.

```bash
# Ping the root URL to see if the service is running
curl http://localhost:4000/

# Expected Output:
# {"message":"Food Service API is running!"}
```

#### 2. Create a New Food Item (POST)

We need to create an item first to be able to test the other endpoints.

```bash
# POST /api/foods
# Create a new food item and pipe the output to jq for formatting
curl -X POST http://localhost:4000/api/foods \
-H "Content-Type: application/json" \
-d '{
  "name": "Classic Burger",
  "image_url": "https://example.com/images/burger.jpg",
  "rating": 4.8,
  "restaurant_name": "The Burger Joint",
  "restaurant_logo_url": "https://example.com/logos/burger_joint.png",
  "restaurant_status": "Open Now"
}' | jq

# ---
# Expected Output (Note down the "id", we will use it later. It will likely be 1):
# {
#   "id": 1,
#   "name": "Classic Burger",
#   "image_url": "https://example.com/images/burger.jpg",
#   "rating": "4.8",
#   "restaurant_name": "The Burger Joint",
#   "restaurant_logo_url": "https://example.com/logos/burger_joint.png",
#   "restaurant_status": "Open Now",
#   "created_at": "...",
#   "updated_at": "..."
# }
```

#### 3. Get All Food Items (GET)

Now, let's retrieve the list of all foods to see if our new item is there.

```bash
# GET /api/foods
curl http://localhost:4000/api/foods | jq

# ---
# Expected Output:
# [
#   {
#     "id": 1,
#     "name": "Classic Burger",
#     ...
#   }
# ]
```

#### 4. Search for a Food Item by Name (GET with Query)

This tests the `?name=` query parameter.

```bash
# GET /api/foods?name=burger
# Use quotes around the URL to prevent shell issues with special characters
curl "http://localhost:4000/api/foods?name=burger" | jq

# ---
# Expected Output (An array containing items with "burger" in their name):
# [
#   {
#     "id": 1,
#     "name": "Classic Burger",
#     ...
#   }
# ]
```

#### 5. Get a Single Food Item by ID (GET)

Let's fetch the specific item we created. **Replace `1` with the actual `id`** you received in step 2.

```bash
# GET /api/foods/:id
curl http://localhost:4000/api/foods/1 | jq

# ---
# Expected Output (The single object for the Classic Burger):
# {
#   "id": 1,
#   "name": "Classic Burger",
#   ...
# }
```

#### 6. Update a Food Item (PUT)

Now we'll update the rating and status of our burger. **Replace `1` with your food's `id`**.

```bash
# PUT /api/foods/:id
curl -X PUT http://localhost:4000/api/foods/1 \
-H "Content-Type: application/json" \
-d '{
  "name": "Classic Cheeseburger",
  "rating": 4.9,
  "restaurant_status": "Closed"
}' | jq

# ---
# Expected Output (The updated object):
# {
#   "id": 1,
#   "name": "Classic Cheeseburger",
#   "rating": "4.9",
#   "restaurant_status": "Closed",
#   ...
# }
```

#### 7. Delete a Food Item (DELETE)

Finally, let's delete the item we've been testing. **Replace `1` with your food's `id`**.

```bash
# DELETE /api/foods/:id
curl -X DELETE http://localhost:4000/api/foods/1 | jq

# ---
# Expected Output:
# {
#   "message": "Food item deleted successfully"
# }
```

#### 8. Verify Deletion

If we try to get the same item again, we should get a "not found" error.

```bash
# GET /api/foods/:id (should fail with 404)
curl http://localhost:4000/api/foods/1 | jq

# ---
# Expected Output:
# {
#   "message": "Food item not found"
# }
```

---

### Complete Test Script