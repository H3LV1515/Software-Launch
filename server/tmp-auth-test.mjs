import 'dotenv/config';
import AuthService from './src/modules/auth/auth.service.js';

try {
  const result = await AuthService.login('admin@softwarelaunch.com', 'admin123');
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error);
  console.error(error.stack);
  process.exit(1);
}
