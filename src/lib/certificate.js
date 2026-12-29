// Gera o certificado de conclusão como imagem PNG, desenhada no navegador.
export function drawCertificate({ name, courseTitle, lessons, dateText, workload, scoreText, code }) {
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 990;
  const ctx = canvas.getContext("2d");
  const navy = "#172A42";
  const green = "#0F8A65";

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = navy;
  ctx.lineWidth = 10;
  ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);
  ctx.strokeStyle = green;
  ctx.lineWidth = 3;
  ctx.strokeRect(58, 58, canvas.width - 116, canvas.height - 116);

  ctx.textAlign = "center";
  ctx.fillStyle = green;
  ctx.font = "bold 44px Georgia, serif";
  ctx.fillText("Fala+", canvas.width / 2, 170);
  ctx.fillStyle = "#64748B";
  ctx.font = "26px Arial, sans-serif";
  ctx.fillText("Sua voz. Sua evolução.", canvas.width / 2, 212);

  ctx.fillStyle = navy;
  ctx.font = "bold 64px Georgia, serif";
  ctx.fillText("Certificado de Conclusão", canvas.width / 2, 330);

  ctx.fillStyle = "#334155";
  ctx.font = "30px Arial, sans-serif";
  ctx.fillText("Certificamos que", canvas.width / 2, 420);

  ctx.fillStyle = navy;
  ctx.font = "bold 58px Georgia, serif";
  ctx.fillText(name, canvas.width / 2, 500);

  ctx.fillStyle = "#334155";
  ctx.font = "30px Arial, sans-serif";
  ctx.fillText("concluiu o curso", canvas.width / 2, 570);

  ctx.fillStyle = green;
  ctx.font = "bold 44px Georgia, serif";
  wrapText(ctx, courseTitle, canvas.width / 2, 640, canvas.width - 320, 54);

  ctx.fillStyle = "#64748B";
  ctx.font = "26px Arial, sans-serif";
  ctx.fillText(
    `${lessons} aulas concluídas${workload ? ` · carga horária ${workload}` : ""}${scoreText ? ` · ${scoreText}` : ""}`,
    canvas.width / 2,
    775,
  );
  ctx.fillText(dateText, canvas.width / 2, 815);
  if (code) {
    ctx.font = "20px Arial, sans-serif";
    ctx.fillText(`Código de verificação: ${code}`, canvas.width / 2, 950);
  }

  ctx.strokeStyle = navy;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 220, 880);
  ctx.lineTo(canvas.width / 2 + 220, 880);
  ctx.stroke();
  ctx.fillStyle = "#334155";
  ctx.font = "24px Arial, sans-serif";
  ctx.fillText("Fala+ Academy", canvas.width / 2, 922);

  return canvas;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, currentY);
}

export function downloadCertificate(canvas, fileName) {
  const link = document.createElement("a");
  link.download = fileName;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export async function shareCertificate(canvas, fileName) {
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) return false;
  const file = new File([blob], fileName, { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title: "Meu certificado Fala+" });
    return true;
  }
  return false;
}
