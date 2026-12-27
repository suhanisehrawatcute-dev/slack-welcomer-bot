import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});
app.event("member_joined_channel", async ({ event, say, client }) => {
  if (event.channel === process.env.CHANNEL_ID) {
    const result = await say(
      `Welcome to #friendos, <@${event.user}>! 🎉 So glad you're here!`
    );

    if (result.ts) {
      await client.reactions.add({
        channel: event.channel,
        name: "wave",
        timestamp: result.ts,
      });
    }
  }
});

app.message(/hello fernando/i, async ({ message, say }) => {
  if (message.subtype === undefined) {
    await say(`Hey <@${message.user}>! Fernando the Seventy-Eighth reporting for duty! 🤖✨`);
  }
});app.command('/fernando', async ({ command, ack, respond }) => {
  
  await ack();
  await respond({
    text: `Hey <@${command.user_id}>! 🎉 You're crushing it today—keep up the amazing work! 🚀`,
    response_type: 'in_channel', 
  });
});


(async () => {
  await app.start(process.env.PORT || 3000);
  app.logger.info("⚡️ Bolt app is running!");
})();
