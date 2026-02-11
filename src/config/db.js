const mongoose = require('mongoose');





function connectToDB() {
    mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Server is Connected to MongoDB');
    }
    )
    .catch((err) => {
        console.error('Error connecting to MongoDB:', err);
        process.exit(1); // Exit the process with an error code
    }
    );
}

module.exports = connectToDB;