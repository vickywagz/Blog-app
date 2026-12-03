var JwtStrategy = require("passport-jwt").Strategy;
var ExtractJwt = require("passport-jwt").ExtractJwt;
var User = require("../models/user");

module.exports = function (passport) {
  var opts = {
    secretOrKey: process.env.SECRET,
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  };

  passport.use(
    new JwtStrategy(opts, async function (jwt_payload, done) {
      try {
        const user = await User.findById(jwt_payload._id || jwt_payload.id);
        return user ? done(null, user) : done(null, false);
      } catch (err) {
        console.error("Auth lookup failed:", err.message);
        return done(err, false);
      }
    }),
  );
};
