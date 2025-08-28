const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

const checkSubscription = (requiredTier = 'starter') => {
  return (req, res, next) => {
    const userTier = req.user?.subscriptionTier || 'starter';
    
    const tierLevels = {
      'starter': 1,
      'professional': 2,
      'enterprise': 3
    };

    if (tierLevels[userTier] < tierLevels[requiredTier]) {
      return res.status(403).json({
        error: 'Insufficient subscription level',
        required: requiredTier,
        current: userTier
      });
    }

    next();
  };
};

module.exports = {
  authenticateToken,
  checkSubscription
};