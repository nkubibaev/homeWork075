import express from 'express';


const {Vigenere} = require('caesar-salad') as {
    Vigenere: {
        Cipher(password: string): {
            crypt(text: string): string;
        };
        Decipher(password: string): {
            crypt(text: string): string;
        };
    };
};

const cipherRouter = express.Router();

cipherRouter.post('/encode', (req, res) => {
    const { password, message } = req.body;

    if (!password?.trim() || !message?.trim()) {
        return res.status(400).send({
            error: 'Password and message are required',
        });
    }

    const encoded = Vigenere
        .Cipher(password)
        .crypt(message.toLowerCase());

    res.send({encoded});
});

cipherRouter.post('/decode', (req, res) => {
    const {password, message} = req.body;

    if (!password || !message) {
        return res.status(400).send({
            error: 'Password and message are required',
        });
    }

    const decoded = Vigenere
        .Decipher(password)
        .crypt(message.toLowerCase());

    res.send({decoded});
});

export default cipherRouter;