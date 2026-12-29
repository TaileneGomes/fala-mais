// Gera a apostila do curso numa página pronta para imprimir/salvar em PDF.
function escapeHtml(text) {
  return String(text || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function openApostila(course, lessonDetails) {
  const lessons = course.modules.flatMap((module) => module.lessons);
  const sections = lessons
    .map((lesson, index) => {
      const detail = lessonDetails[lesson.id];
      const paragraphs = (detail?.paragraphs || [lesson.content])
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join("");
      const points = detail?.keyPoints
        ? `<h3>Pontos-chave</h3><ul>${detail.keyPoints.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>`
        : "";
      const model = detail?.model
        ? `<div class="model"><h3>Modelo para adaptar</h3><p>${escapeHtml(detail.model)}</p></div>`
        : "";
      return `
        <section>
          <h2>Aula ${index + 1} — ${escapeHtml(lesson.title)}</h2>
          ${detail?.objective ? `<p class="objective"><strong>Objetivo:</strong> ${escapeHtml(detail.objective)}</p>` : ""}
          ${paragraphs}
          ${points}
          ${model}
          <div class="exercise"><h3>Exercício</h3><p>${escapeHtml(lesson.exercise)}</p></div>
        </section>`;
    })
    .join("");

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<title>Apostila — ${escapeHtml(course.title)} · Fala+</title>
<style>
  body { font-family: Georgia, serif; color: #172A42; max-width: 760px; margin: 40px auto; padding: 0 24px; line-height: 1.75; }
  header { text-align: center; border-bottom: 3px solid #0F8A65; padding-bottom: 24px; margin-bottom: 32px; }
  header .brand { color: #0F8A65; font-size: 30px; font-weight: bold; }
  header h1 { font-size: 32px; margin: 12px 0 6px; }
  header p { color: #64748B; font-family: Arial, sans-serif; }
  section { page-break-inside: avoid; margin-bottom: 36px; }
  h2 { font-size: 22px; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px; }
  h3 { font-family: Arial, sans-serif; font-size: 15px; color: #0F8A65; margin-bottom: 6px; }
  .objective { background: #F6F8FB; padding: 12px 16px; border-radius: 8px; }
  .model, .exercise { background: #E7F4EF; padding: 14px 18px; border-radius: 8px; margin-top: 14px; }
  footer { text-align: center; color: #64748B; font-family: Arial, sans-serif; font-size: 13px; margin-top: 48px; }
  .print-bar { text-align: center; margin-bottom: 28px; font-family: Arial, sans-serif; }
  .print-bar button { background: #0F8A65; color: white; border: 0; border-radius: 8px; padding: 12px 22px; font-size: 16px; cursor: pointer; }
  @media print { .print-bar { display: none; } body { margin: 0 auto; } }
</style>
</head>
<body>
  <div class="print-bar"><button onclick="window.print()">Salvar em PDF / Imprimir</button></div>
  <header>
    <div class="brand">Fala+</div>
    <h1>${escapeHtml(course.title)}</h1>
    <p>${escapeHtml(course.description)}<br />${course.lessons} aulas · ${escapeHtml(course.duration)}</p>
  </header>
  ${sections}
  <footer>Fala+ — Sua voz. Sua evolução.</footer>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  window.open(url, "_blank", "noopener");
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}
