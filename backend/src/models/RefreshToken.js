import mongoose from 'mongoose';
const refreshTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true,
        unique: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    expiryDate: {
        type: Date,
        required: true
    }
}, { timestamps: true });
refreshTokenSchema.statics.createToken = async function (user) {
    const expiredAt = new Date();
    expiredAt.setDate(expiredAt.getDate() + 7); 
    const _token = new mongoose.Types.ObjectId().toHexString() + new mongoose.Types.ObjectId().toHexString();
    const token = new this({
        token: _token,
        user: user._id,
        expiryDate: expiredAt.getTime()
    });
    const refreshToken = await token.save();
    return refreshToken.token;
};
refreshTokenSchema.statics.verifyExpiration = (token) => {
    return token.expiryDate.getTime() < new Date().getTime();
};
const RefreshToken = mongoose.model('RefreshToken', refreshTokenSchema);
export default RefreshToken;
