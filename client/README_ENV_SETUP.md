# Environment Setup Instructions for Thriftstore Frontend

To fix the "Network Error" when fetching products, please follow these steps:

1. In the `thriftstore-backend/client` directory, create a file named `.env` if it does not exist.

2. Add the following line to the `.env` file (replace the URL with your backend server URL):

```
REACT_APP_API_BASE_URL=http://localhost:5000
```

3. Save the `.env` file.

4. Restart the React development server to apply the changes:

```bash
cd thriftstore-backend/client
npm start
```

5. Ensure your backend server is running and accessible at the URL you specified.

---

**Notes:**

- The environment variable must start with `REACT_APP_` to be accessible in React.
- Adjust the backend URL if your backend runs on a different host or port.
- For production deployment, update this variable accordingly.

If you need help creating or verifying this setup, please let me know.
