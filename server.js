const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;
const dbPath = path.join(__dirname, 'coffee.db');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let db;

function initializeDatabase() {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
        return;
      }

      db.serialize(() => {
        db.run(`
          CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT NOT NULL,
            votes INTEGER NOT NULL DEFAULT 0
          )
        `, (err) => {
          if (err) {
            reject(err);
            return;
          }

          db.run(`
            INSERT OR IGNORE INTO items (id, name, description, votes) VALUES
            (1, 'Espresso', 'Bold and concentrated.', 12),
            (2, 'Latte', 'Creamy espresso with steamed milk.', 18),
            (3, 'Cold Brew', 'Smooth and refreshing.', 9)
          `, (err) => {
            if (err) {
              reject(err);
              return;
            }

            resolve();
          });
        });
      });
    });
  });
}

function getItems() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM items ORDER BY id', (err, rows) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(rows);
    });
  });
}

function incrementVote(itemId) {
  return new Promise((resolve, reject) => {
    db.run('UPDATE items SET votes = votes + 1 WHERE id = ?', [itemId], function (err) {
      if (err) {
        reject(err);
        return;
      }

      if (this.changes === 0) {
        reject(new Error('Item not found'));
        return;
      }

      db.get('SELECT * FROM items WHERE id = ?', [itemId], (err, row) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(row);
      });
    });
  });
}

app.get('/api/items', async (req, res) => {
  try {
    const items = await getItems();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load items' });
  }
});

app.post('/api/items/:id/vote', async (req, res) => {
  try {
    const item = await incrementVote(req.params.id);
    res.json(item);
  } catch (error) {
    if (error.message === 'Item not found') {
      res.status(404).json({ error: 'Item not found' });
      return;
    }
    res.status(500).json({ error: 'Failed to update vote' });
  }
});

async function startServer() {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`Coffee rating app running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
