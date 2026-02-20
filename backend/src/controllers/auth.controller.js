export class AuthController {
    /**
     * @param {import('../services/auth.service.js').AuthService} authService
     */
    constructor(authService) {
        this.authService = authService;
    }

    register = async (req, res) => {
        try {
            if (!req.body.email || !req.body.password) return res.status(400).json({ message: 'Please provide email and password' });
            res.status(201).json(await this.authService.register(req.body.email, req.body.password));
        } catch (error) {
            res.status(error.message === 'User already exists' ? 400 : 500).json({ message: error.message });
        }
    }

    login = async (req, res) => {
        try {
            if (!req.body.email || !req.body.password) return res.status(400).json({ message: 'Please provide email and password' });
            res.status(200).json(await this.authService.login(req.body.email, req.body.password));
        } catch (error) {
            res.status(error.message === 'Invalid credentials' ? 401 : 500).json({ message: error.message });
        }
    }

    refresh = async (req, res) => {
        try {
            if (!req.body.refreshToken) return res.status(403).json({ message: 'Refresh token is required' });
            res.status(200).json(await this.authService.refresh(req.body.refreshToken));
        } catch (error) {
            res.status(403).json({ message: error.message });
        }
    }

    logout = async (req, res) => {
        try {
            await this.authService.logout(req.body.refreshToken);
            res.status(200).json({ message: 'Logged out successfully' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}
 