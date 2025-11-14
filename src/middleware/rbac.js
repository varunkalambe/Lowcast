const AppError = require("../utils/AppError");

const requireRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return next(new AppError(
                'Authentication required',
                401,
                'NOT_AUTHENTICATED'
            ));
        }
        
        // Check if user's role is in allowed roles
        if (!allowedRoles.includes(req.user.role)) {
            return next(new AppError(
                `Access denied. Required role: ${allowedRoles.join(' or ')}`,
                403,
                'FORBIDDEN',
                { userRole: req.user.role, requiredRoles: allowedRoles }
            ));
        }
        
        // User has required role, proceed
        next();
    };
};

const requirePremium = (req, res, next) => {
    if(!req.user){
       return next(new AppError(
            'The user is not authenticated',
            401,
            'USER_NOT_FOUND'
       ));
    }
    if(!req.user.ispremium){
        return next(new AppError(
            'User does not has subscription',
            401,
            'USER_NOT_SUBSCRIBED'
        )
        )
}
}

module.exports = {
    requireRole,
    requirePremium
};