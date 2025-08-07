export async function sendMessageToJarvis(message) {
  try {
    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();
    return data.output_text || "Mujhe samajh nahi aaya, sir.";
  } catch (error) {
    console.error("Error:", error);
    return "Backend se connect nahi ho paya.";
  }
}
