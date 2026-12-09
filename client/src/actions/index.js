export async function explain(prevState, formData) {
  const code = formData.get("code");
  const language = formData.get("language");
  const style = formData.get("style") || "plain-english";

  try {
    const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/explain-code`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, language, style }),
    });

    if (!res.ok) {
      return {
        success: false,
        error: "We could not reach the translator right now. Please try again in a moment.",
        code,
        language,
        style,
        timestamp: Date.now(),
      };
    }

    const data = await res.json();

    return {
      success: true,
      data,
      code,
      language,
      style,
      timestamp: Date.now(),
    };
  } catch (err) {
    return {
      success: false,
      error: `Something went wrong while connecting: ${err?.message || "Please check your internet connection."}`,
      code,
      language,
      style,
      timestamp: Date.now(),
    };
  }
}
