/**
 * index.ts
 *
 * 모든 설정을 통합하여 export
 */

import db from './database';
import { jwtConfig } from './jwt';

export { db, jwtConfig };
