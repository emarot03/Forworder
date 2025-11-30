const { Telegraf, Markup } = require("telegraf");

const bot = new Telegraf(process.env.BOT_TOKEN);

const SOURCE_CHAT = Number(process.env.SOURCE_CHAT);
const TARGET_CHAT = Number(process.env.TARGET_CHAT);

const keywords = ["google", "Google", "gmail", "Gmail"];

bot.on("message", async (ctx) => {

    if (ctx.chat.id !== SOURCE_CHAT) return;

    let text = ctx.message.text || ctx.message.caption || "";

    if (!keywords.some(k => text.includes(k))) return;

    const keyboard = Markup.inlineKeyboard([
        Markup.button.url("NUMBER BOT ✆", "https://t.me/emarotkhondokar")
    ]);

    try {
        if (ctx.message.photo) {
            await ctx.telegram.sendPhoto(TARGET_CHAT, ctx.message.photo[0].file_id, {
                caption: text,
                reply_markup: keyboard.reply_markup
            });
        } 
        else if (ctx.message.video) {
            await ctx.telegram.sendVideo(TARGET_CHAT, ctx.message.video.file_id, {
                caption: text,
                reply_markup: keyboard.reply_markup
            });
        } 
        else if (ctx.message.text) {
            await ctx.telegram.sendMessage(TARGET_CHAT, text, {
                reply_markup: keyboard.reply_markup
            });
        } 
        else {
            await ctx.telegram.copyMessage(TARGET_CHAT, SOURCE_CHAT, ctx.message.message_id, {
                reply_markup: keyboard.reply_markup
            });
        }
    } catch (e) {
        console.log("Error:", e);
    }
});

bot.launch();