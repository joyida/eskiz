import { EskizSMS } from "@joyida/eskiz";

// Example usage of Eskiz SMS SDK
async function main() {
  const client = new EskizSMS({
    email: Bun.env.ESKIZ_EMAIL || "your@email.uz",
    password: Bun.env.ESKIZ_PASSWORD || "your_password",
  });

  try {
    // Login
    console.log("🔐 Logging in...");
    await client.auth.login();
    console.log("✅ Logged in successfully");

    // Get user info
    console.log("\n👤 Getting user info...");
    const user = await client.auth.getUser();
    console.log(`User: ${user.name}`);
    console.log(`Email: ${user.email}`);
    console.log(`Role: ${user.role}`);

    // Get balance
    console.log("\n💰 Getting balance...");
    const balance = await client.user.getBalance();
    console.log(`Balance: ${balance} UZS`);

    // Get nicknames
    console.log("\n📛 Getting sender names...");
    const nicknames = await client.user.getNicknames();
    console.log("Available nicknames:", nicknames);

    // Check SMS
    console.log("\n📝 Checking SMS...");
    const check = await client.sms.check("Test message from Eskiz SDK");
    console.log(`Parts: ${check.parts_count}`);
    console.log(`Can send: ${check.can_send}`);
    if (check.info && check.info.length > 0) {
      console.log(`Price: ${check.info[0]?.price} UZS`);
    }

    // Uncomment to send SMS
    /*
    console.log('\n📤 Sending SMS...');
    const sms = await client.sms.send({
      mobile_phone: '998901234567',
      message: 'Test message from Eskiz SDK',
      from: '4546',
    });
    console.log(`✅ SMS sent! ID: ${sms.id}`);

    // Wait a bit and check status
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    console.log('\n📊 Checking SMS status...');
    const status = await client.messages.getStatus(sms.id);
    console.log(`Status: ${status.status}`);
    */

    // Get monthly report
    console.log("\n📈 Getting monthly report...");
    const monthly = await client.reports.getMonthly(2026);
    console.log("Monthly totals:", monthly);
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

// Run example
main();
