const getHealth = (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Public API is running successfully'
    });
};

module.exports = { getHealth };