import express from 'express';
import cors from 'cors';
import { setupRoutes } from './routes';
import { store } from './store';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Initialize store with data
store.seed(50);

setupRoutes(app);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

