
exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({
        success: false,
        message: "Method tidak diizinkan."
      })
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");

    const appsScriptUrl = process.env.APPS_SCRIPT_URL;
    const apiSecret = process.env.ABSENSI_API_SECRET;

    if (!appsScriptUrl || !apiSecret) {
      throw new Error("Konfigurasi server belum lengkap.");
    }

    const response = await fetch(appsScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...body,
        secret: apiSecret
      }),
      redirect: "follow"
    });

    const result = await response.json();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      },
      body: JSON.stringify(result)
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        success: false,
        message: "Terjadi kesalahan pada penghubung server."
      })
    };
  }
};
