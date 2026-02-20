import jwt from 'jsonwebtoken';

export class AuthService {
    /**
     * @param {import('../repositories/user.repository.js').UserRepository} userRepository
     * @param {import('../repositories/refreshToken.repository.js').RefreshTokenRepository} refreshTokenRepository
     */
    constructor(userRepository, refreshTokenRepository) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
    }

    generateAccessToken(userId) {
        return jwt.sign(
            { id: userId },
            process.env.JWT_SECRET || 'fallback_secret',
            { expiresIn: '15m' }
        );
    }

    async register(email, password) {
        if (await this.userRepository.findByEmail(email)) {
            throw new Error('User already exists');
        }
        const user = await this.userRepository.create({ email, password });
        return this.createTokens(user);
    }

    async login(email, password) {
        const user = await this.userRepository.findByEmail(email);
        if (!user || !(await user.comparePassword(password))) {
            throw new Error('Invalid credentials');
        }
        return this.createTokens(user);
    }

    async refresh(requestToken) {
        const tokenDoc = await this.refreshTokenRepository.findByToken(requestToken);
        if (!tokenDoc) throw new Error('Refresh token is not in database');
        if (this.refreshTokenRepository.verifyExpiration(tokenDoc)) {
            await this.refreshTokenRepository.deleteById(tokenDoc._id);
            throw new Error('Refresh token was expired. Please make a new signin request');
        }
        return {
            accessToken: this.generateAccessToken(tokenDoc.user._id),
            refreshToken: tokenDoc.token
        };
    }

    async logout(refreshToken) {
        if (refreshToken) await this.refreshTokenRepository.deleteByToken(refreshToken);
    }

    async createTokens(user) {
        const accessToken = this.generateAccessToken(user._id);
        const refreshToken = await this.refreshTokenRepository.createToken(user);
        return { user: { id: user._id, email: user.email }, accessToken, refreshToken };
    }
}
 