import 'dotenv/config';
import AuthService from './src/modules/auth/auth.service.js';
console.log('JWT_SECRET=', process.env.JWT_SECRET ? 'present' : 'missing');
try {
  const result = await AuthService.login('admin@softwarelaunch.com', 'admin123');
  console.log('AUTH SUCCESS', JSON.stringify(result, null, 2));
} catch (error) {
  console.error('AUTH ERROR', error);
  console.error(error.stack);
  process.exit(1);
}
