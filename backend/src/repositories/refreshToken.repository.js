export class RefreshTokenRepository {
    /**
     * @param {import('mongoose').Model} refreshTokenModel
     */
    constructor(refreshTokenModel) {
        this.RefreshToken = refreshTokenModel;
    }

    async createToken(user) {
        return this.RefreshToken.createToken(user);
    }

    async findByToken(token) {
        return this.RefreshToken.findOne({ token }).populate('user');
    }

    verifyExpiration(refreshToken) {
        return this.RefreshToken.verifyExpiration(refreshToken);
    }

    async deleteById(id) {
        return this.RefreshToken.findByIdAndDelete(id);
    }

    async deleteByToken(token) {
        return this.RefreshToken.findOneAndDelete({ token });
    }
}
