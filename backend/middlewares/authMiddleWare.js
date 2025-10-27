const jwt = require('jsonwebtoken');

const authMiddleWare = (req, res, next) => {
    const header = req.headers['authorization'];
    if (!header) {//
        return res.send({ error:" you are not authorized"});
    }

    const token = header.split(' ')[1]; // Bearer ar token ta alada kora holo  orthat 0 te bearer ar 1 e token tai amra 1 diye token ta nilam
    jwt.verify(token, process.env.ACCESS_SECRET, (err, decoded) => {//
        if (err) {//jodi token ta thik na thake tahole error ta send korbe
            return res.send({ error: "you are not authorized" });
        }
        req.user = decoded; // jodi token ta thik thake tahole req ar modhe user er modhe decoded ta rakhbe

        next();  // jodi token ta thik thake tahole next() call kora holo jate kore next controller a jete pare
    })
}
module.exports = authMiddleWare;