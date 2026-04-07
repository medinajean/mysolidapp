const fs = require('fs');
const path = require('path');

// Create directory structure
const dirs = [
  'src/domain',
  'src/application',
  'src/infrastructure/database/models/PostgreSQL',
  'src/infrastructure/database/models/MongoDB',
  'src/infrastructure/web/controllers',
  'src/infrastructure/web/routes',
  'src/infrastructure/web/middlewares',
  'src/infrastructure/config',
  'src/di'
];

dirs.forEach(dir => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✓ Created: ${dir}`);
  }
});

console.log('\n✅ Directory structure created successfully!');
