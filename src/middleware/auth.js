import { verifyToken } from '../utils/auth.js';

function attachUser(req, _res, next) {
  const authHeader = req.headers?.authorization || '';
  let user = null;

  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token) {
      const decoded = verifyToken(token);
      if (decoded) {
        user = decoded;
      }
    }
  }

  req.user = user;
  return next();
}

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ success: false, error: 'Yetkisiz erişim.' });
  }
  return next();
}

function requireSeller(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ success: false, error: 'Yetkisiz erişim.' });
  }
  if (req.user.role !== 'SELLER') {
    return res.status(403).json({ success: false, error: 'Only SELLER role can access this resource' });
  }
  return next();
}

export { attachUser, requireAuth, requireSeller };
