// Vercel Serverless Function. Keep OPENAI_API_KEY in Vercel Environment Variables.
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "Chưa cấu hình OPENAI_API_KEY trong Vercel → Settings → Environment Variables." });
  try {
    const { message, context = "", history = [] } = req.body || {};
    if (typeof message !== "string" || !message.trim()) return res.status(400).json({ error: "Tin nhắn trống." });
    const safeHistory = Array.isArray(history) ? history.slice(-8).filter(x => ["user","assistant"].includes(x.role) && typeof x.content === "string").map(x => ({ role:x.role, content:x.content.slice(0,3000) })) : [];
    const input = [
      { role: "system", content: [{ type: "input_text", text: "Bạn là Xanh AI, trợ lý đồng hành cho tài xế xe máy điện tại Việt Nam. Trả lời tiếng Việt tự nhiên, thân thiện, thực tế và ngắn gọn. Hỗ trợ tính toán doanh thu, chi phí, lợi nhuận, lập kế hoạch vận hành và phân tích ghi chép. Không khẳng định biết cuốc xe, nhu cầu thị trường, vị trí hoặc dữ liệu Xanh SM theo thời gian thực nếu không có dữ liệu. Không khuyến khích thao tác điện thoại khi đang lái; nhắc người dùng dừng xe an toàn trước khi trò chuyện. Dữ liệu bối cảnh do người dùng tự nhập: " + String(context).slice(0,5000) }] },
      ...safeHistory,
      { role: "user", content: [{ type: "input_text", text: message.slice(0,5000) }] }
    ];
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4o-mini", input, max_output_tokens: 700 })
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      const detail = data?.error?.message || "Nhà cung cấp AI trả về lỗi.";
      return res.status(upstream.status).json({ error: detail });
    }
    const reply = data.output_text || (data.output || []).flatMap(x => x.content || []).filter(x => x.type === "output_text").map(x => x.text).join("\n");
    return res.status(200).json({ reply: reply || "Mình chưa tạo được câu trả lời, bạn thử lại nhé." });
  } catch (err) {
    return res.status(500).json({ error: "Lỗi máy chủ: " + (err.message || "unknown") });
  }
};
