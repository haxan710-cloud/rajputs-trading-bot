export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization"
        }
      });
    }

    const headers = {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    };

    if (url.pathname === "/health") {
      return new Response(JSON.stringify({
        success: true,
        status: "online",
        bot: "Rajput Trading Bot"
      }), { headers });
    }

    if (url.pathname === "/auth/login" && request.method === "POST") {
      const body = await request.json();

      if (
        body.username !== env.BOT_USERNAME ||
        body.password !== env.BOT_PASSWORD
      ) {
        return new Response(JSON.stringify({
          success: false,
          error: "Invalid login"
        }), { status: 401, headers });
      }

      return new Response(JSON.stringify({
        success: true,
        message: "Login successful"
      }), { headers });
    }

    return new Response(JSON.stringify({
      success: false,
      error: "Route not found"
    }), { status: 404, headers });
  }
};
