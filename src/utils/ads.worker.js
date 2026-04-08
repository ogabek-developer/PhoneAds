import { Worker } from 'bullmq';
import Advertisement from '../backend/models/Ads.model.js';
import Client from '../backend/models/Client.model.js';
import bot from '../bot/bot.js';
import { config } from 'dotenv';
config();

const REDIS_ENABLED = process.env.REDIS_ENABLED !== 'false';

let adShareWorker = null;

if (REDIS_ENABLED) {

  const REDIS_URL = process.env.REDIS_URL;

  if (!REDIS_URL) {
    console.error('❌ REDIS_URL topilmadi');
  } else {

    // GOODS CONDITION TARJIMA
    const goodsConditionTranslate = (condition, lang) => {

      const map = {
        yangi: {
          uz: "✅ Yangi",
          ru: "✅ Новый"
        },
        ishlatilgan: {
          uz: "♻️ Ishlatilgan",
          ru: "♻️ Использован"
        },
        "qisman tiklangan": {
          uz: "🔧 Qisman tiklangan",
          ru: "🔧 Восстановлен"
        },
        новый: {
          uz: "✅ Yangi",
          ru: "✅ Новый"
        },
        использованный: {
          uz: "♻️ Ishlatilgan",
          ru: "♻️ Использован"
        },
        использован: {
          uz: "♻️ Ishlatilgan",
          ru: "♻️ Использован"
        },
        восстановлен: {
          uz: "🔧 Qisman tiklangan",
          ru: "🔧 Восстановлен"
        },
        отремонтированный: {
          uz: "🔧 Qisman tiklangan",
          ru: "🔧 Восстановлен"
        }
      };

      const normalized = condition?.toLowerCase();

      if (map[normalized]) {
        return map[normalized][lang];
      }

      return condition;
    };

    const normalizePictures = (raw) => {

      if (Array.isArray(raw) && raw.length) return raw;

      if (typeof raw === "string" && raw.trim()) {

        try {

          const parsed = JSON.parse(raw);

          if (Array.isArray(parsed)) return parsed;

        } catch {}

        return [raw];

      }

      return [];
    };

    try {

      const connection = {
        url: REDIS_URL,
      };

      if (REDIS_URL.startsWith('rediss://')) {
        connection.tls = {
          rejectUnauthorized: false,
        };
      }

      adShareWorker = new Worker(
        'ad-share-queue',

        async (job) => {

          const { adId, clientId } = job.data;

          console.log(`📤 E'lon yuborilmoqda: ${adId}`);

          try {

            const tg_username = process.env.CHANNEL_USERNAME;

            const ad = await Advertisement.findOne({
              where: { id: adId, clientId },
              include: {
                model: Client,
                as: "client"
              }
            });

            if (!ad) {
              throw new Error("E'lon topilmadi");
            }

            const chat = await bot.getChat(tg_username);

            const chatId = chat.id;

            const me = await bot.getMe();

            const botMember = await bot.getChatMember(chatId, me.id);

            if (!["administrator","creator"].includes(botMember.status)) {
              throw new Error("Bot kanal admin emas");
            }

            const lang = ad.client?.platform_language === "ru" ? "ru" : "uz";

            const goodsCondition = goodsConditionTranslate(
              ad.goods_condition,
              lang
            );

            let caption;

            if (lang === "ru") {

              caption = `
📱 <b>${ad.advertisement_name}</b>

💰 <b>Цена:</b> ${ad.price} ${ad.price_currency.toUpperCase()}

📦 <b>Модель:</b> ${ad.model.toUpperCase()}
💾 <b>Оперативная память:</b> ${ad.ram}
🗄️ <b>Память:</b> ${ad.rom}
${goodsCondition}

🆔 <b>Имя пользователя:</b> @${ad.client.tg_username}
📞 <b>Тел:</b> ${ad.client.phone}
📍 <b>Регион:</b> ${ad.region}

📝 <b>Описание:</b>
${ad.short_description}
`.trim();

            } else {

              caption = `
📱 <b>${ad.advertisement_name}</b>

💰 <b>Narxi:</b> ${ad.price} ${ad.price_currency.toUpperCase()}

📦 <b>Model:</b> ${ad.model.toUpperCase()}
💾 <b>RAM:</b> ${ad.ram}
🗄️ <b>ROM:</b> ${ad.rom}
${goodsCondition}

🆔 <b>Username:</b> @${ad.client.tg_username}
📞 <b>Tel:</b> ${ad.client.phone}
📍 <b>Region:</b> ${ad.region}

📝 <b>Tavsif:</b>
${ad.short_description}
`.trim();

            }

            const pictures = normalizePictures(ad.goods_picture);

            const mediaGroup = pictures.map((url, index) => ({
              type: "photo",
              media: url,
              ...(index === 0
                ? { caption, parse_mode: "HTML" }
                : {})
            }));

            const sentMessages = await bot.sendMediaGroup(
              chatId,
              mediaGroup
            );

            const messageIds = sentMessages.map(
              m => m.message_id
            );

            await ad.update({
              telegramMessageIds: JSON.stringify(messageIds),
              telegramChatId: String(chatId),
              views: 0
            });

            console.log("✅ E'lon yuborildi");

            return {
              success: true,
              telegramMessageIds: messageIds
            };

          } catch (error) {

            console.error("❌ Xato:", error.message);

            throw error;
          }
        },

        {
          connection,
          concurrency: 5
        }
      );

      adShareWorker.on('completed', job => {
        console.log(`✅ Job ${job.id} bajarildi`);
      });

      adShareWorker.on('failed', (job, err) => {
        console.error(`❌ Job ${job?.id} xato:`, err.message);
      });

      adShareWorker.on('error', err => {
        console.error("❌ Worker error:", err.message);
      });

      console.log("✅ Worker ishga tushdi");

    } catch (error) {

      console.error("❌ Worker yaratishda xato:", error.message);

      adShareWorker = null;
    }
  }

} else {

  console.log("ℹ️ Worker o'chirilgan");

}

export default adShareWorker;