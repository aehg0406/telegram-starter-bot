import { Bot, InlineKeyboard } from "grammy";

const token = process.env.BOT\_TOKEN;

if (!token) {
  throw new Error("BOT\_TOKEN is missing. Add it in FadeHost Environment Variables.");
}

const bot = new Bot(token);

const mainMenu = new InlineKeyboard()
  .text("📐 الرياضيات", "math").row()
  .text("🧬 العلوم الطبيعية", "science").row()
  .text("⚡ الفيزياء", "physics").row()
  .text("💳 الاشتراك", "subscribe").row()
  .text("ℹ️ المساعدة", "help");

bot.command("start", async (ctx) => {
  await ctx.reply(
    "🎓 مرحباً بك في AEHG BAC 2027!\n\n" +
    "منصتك للتحضير لشهادة البكالوريا – شعبة العلوم التجريبية.\n\n" +
    "اختر المادة التي تريد الدراسة فيها:",
    { reply\_markup: mainMenu }
  );
});

bot.command("help", async (ctx) => {
  await ctx.reply(
    "📚 AEHG BAC 2027\n\n" +
    "استعمل /start لفتح القائمة الرئيسية.\n" +
    "اختر المادة للوصول إلى مواردها."
  );
});

bot.callbackQuery("math", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.reply(
    "📐 قسم الرياضيات\n\n" +
    "1️⃣ الدروس\n2️⃣ الملخصات\n3️⃣ التمارين\n4️⃣ الاختبارات\n\n" +
    "المحتوى التعليمي سيُضاف قريباً."
  );
});

bot.callbackQuery("science", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.reply(
    "🧬 قسم العلوم الطبيعية\n\n" +
    "1️⃣ الدروس\n2️⃣ الملخصات\n3️⃣ التمارين\n4️⃣ الاختبارات\n\n" +
    "المحتوى التعليمي سيُضاف قريباً."
  );
});

bot.callbackQuery("physics", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.reply(
    "⚡ قسم الفيزياء\n\n" +
    "1️⃣ الدروس\n2️⃣ الملخصات\n3️⃣ التمارين\n4️⃣ الاختبارات\n\n" +
    "المحتوى التعليمي سيُضاف قريباً."
  );
});

bot.callbackQuery("subscribe", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.reply(
    "💳 اشتراك AEHG BAC 2027\n\n" +
    "السعر: 150 Telegram Stars\n" +
    "المدة: 30 يوماً\n\n" +
    "سيتم تفعيل الدفع الإلكتروني قريباً."
  );
});

bot.callbackQuery("help", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.reply(
    "ℹ️ للمساعدة، استعمل /start للعودة إلى القائمة الرئيسية."
  );
});

bot.catch((err) => {
  console.error("Bot error:", err);
});

bot.start();
console.log("AEHG BAC 2027 is running!");

process.once("SIGINT", () => bot.stop());
process.once("SIGTERM", () => bot.stop());
