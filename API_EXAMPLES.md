# API Examples (cURL)

Here are some examples of how to interact with the API using `curl`.

### Prerequisites

- Make sure the server is running (`npm run dev`).
- Make sure you have `jq` installed to easily parse the JSON responses. You can usually get it with `sudo apt-get install jq` or `brew install jq`.

### 1. Login and Store the Token

This command sends a `POST` request to the login endpoint. It then pipes the JSON response to `jq` to extract the `token` and save it into a shell variable named `TOKEN`.

```bash
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
-H "Content-Type: application/json" \
-d '{
  "username": "your_admin_username",
  "password": "your_admin_password"
}' | jq -r .token)
```

**Note:** Replace `"your_admin_username"` and `"your_admin_password"` with the credentials you created when you ran `npm run seed`.

After running this, you can check that the token is stored by running:
`echo $TOKEN`

### 2. Create a New Post Using the Token

Now you can use the `$TOKEN` variable in the `Authorization` header to create a new post.

```bash
curl -X POST http://localhost:3000/api/posts \
-H "Content-Type: application/json" \
-H "Authorization: Bearer $TOKEN" \
-d '{
  "title": "My First Post via cURL",
  "content": "<h1>Hello World!</h1><p>This is content created using curl.</p>",
  "status": "published",
  "categories": []
}'
```

**Note on `categories`:** The `categories` field expects an array of Category IDs. You would first need to create categories (or get existing ones) and then put their `_id` values in this array, like `["632c...","632d..."]`.

### 3. Get Posts

#### Get All Published Posts (Public)

This is a public endpoint, so you don't need an authentication token. This will only return posts with a `status` of `"published"`.

```bash
curl http://localhost:3000/api/public/posts
```

#### Get All Posts, Including Drafts (Admin)

To see all posts, including drafts, you must be authenticated. This command uses the `$TOKEN` variable we created during the login step.

```bash
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/posts
```

