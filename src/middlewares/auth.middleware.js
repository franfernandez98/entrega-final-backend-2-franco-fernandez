function authMiddleware(role) {
 return (req, res, next) => {
 const token = req.headers.authorization?.split(' ')[1]; 

 if (!token) {
 return res.status(401).json({ message: 'No autorizado: faltan credenciales' });
 }

const user = (token === 'adminToken') ? { role: 'admin' } : { role: 'user' };

 if (role && user.role !== role) {
 return res.status(403).json({ message: 'Prohibido: no tienes permisos' });
 }

 req.user = user;
 next();
};
}

export default authMiddleware;