export class UserRepository {
    /**
     * @param {import('mongoose').Model} userModel
     */
    constructor(userModel) {
        this.User = userModel;
    }

    async findByEmail(email) {
        return this.User.findOne({ email });
    }

    async create(userData) {
        const user = new this.User(userData);
        return user.save();
    }
}
