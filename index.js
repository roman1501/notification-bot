const express = require('express');
const TelegramBot = require('node-telegram-bot-api');

const app = express();

const token = '8061696811:AAHyIn6qGD_aA_3TDar9880B_zi9z-aAmww';

const bot = new TelegramBot(token, {
    polling: true
});


// -------------------
// Web server
// -------------------

app.get('/', (req, res) => {
    res.send('Bot is running 🚀');
});

app.listen(3000, () => {
    console.log('Web server started');
});


// -------------------
// Telegram bot
// -------------------

bot.onText(/\/start/, (msg) => {

    bot.sendMessage(
        msg.chat.id,
        'Привіт! Я notification bot 🚀'
    );
});

bot.onText(/\/notify (.+)/, (msg, match) => {

    const chatId = msg.chat.id;

    const args = match[1].split(' ');

    const seconds = parseInt(args[0]);

    const text = args.slice(1).join(' ');

    if (isNaN(seconds)) {

        bot.sendMessage(
            chatId,
            'Вкажи секунди правильно.'
        );

        return;
    }

    bot.sendMessage(
        chatId,
        `⏰ Добре! Нагадаю через ${seconds} сек.`
    );

    setTimeout(() => {

        bot.sendMessage(
            chatId,
            `🔔 Нагадування: ${text}`
        );

    }, seconds * 1000);
});

console.log('Bot started...');