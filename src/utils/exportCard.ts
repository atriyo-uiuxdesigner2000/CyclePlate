import { DayPlan, DietPreference, FocusProfile, GoalType } from '../types/wellness';
import { DIET_OPTIONS, GOAL_OPTIONS } from './classifier';

function getWrappedLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      currentLine = candidate;
    } else {
      if (currentLine) {
        lines.push(currentLine);
      }
      // Break ultra-long single words safely if needed
      if (ctx.measureText(word).width > maxWidth) {
        let partial = '';
        for (const ch of word) {
          if (ctx.measureText(partial + ch).width > maxWidth && partial) {
            lines.push(partial);
            partial = ch;
          } else {
            partial += ch;
          }
        }
        currentLine = partial;
      } else {
        currentLine = word;
      }
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }
  return lines;
}

function drawLines(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  startY: number,
  lineHeight: number
): number {
  let y = startY;
  for (const line of lines) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

export interface ExportCardParams {
  profile: FocusProfile;
  dayPlan: DayPlan;
  diet: DietPreference;
  goal: GoalType;
}

export async function downloadPocketRoutineCard({
  profile,
  dayPlan,
  diet,
  goal,
}: ExportCardParams): Promise<'downloaded' | 'fallback'> {
  const width = 1080;
  const marginX = 88;
  const contentWidth = width - marginX * 2;

  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');
  if (!mCtx) {
    throw new Error('Canvas 2D context unavailable');
  }

  const dietLabel = DIET_OPTIONS.find((d) => d.id === diet)?.label ?? diet;
  const goalLabel = GOAL_OPTIONS.find((g) => g.id === goal)?.label ?? goal;

  // Pass 1: Measure every text block dynamically so nothing clips or overlaps
  let y = 112; // brand header baseline
  y += 38; // subtitle line
  y += 28; // divider
  y += 52; // gap before profile title

  mCtx.font = '600 38px Georgia, serif';
  const titleLines = getWrappedLines(mCtx, profile.title, contentWidth);
  y += titleLines.length * 46 + 10;

  mCtx.font = '400 22px "Plus Jakarta Sans", system-ui, sans-serif';
  const priorityLines = getWrappedLines(mCtx, profile.dailyPriority, contentWidth);
  y += priorityLines.length * 32 + 26;

  // Meal Plan Box measurements
  const mealBoxTop = y;
  const mealInnerPadX = 32;
  const mealSlotLabelWidth = 178;
  const mealTextXOffset = mealInnerPadX + mealSlotLabelWidth;
  const mealTextMaxWidth = contentWidth - mealTextXOffset - mealInnerPadX;

  let mealContentHeight = 46 + 38; // top padding + box heading
  mCtx.font = '500 19px "Plus Jakarta Sans", system-ui, sans-serif';
  const measuredMeals = dayPlan.meals.map((item) => {
    const lines = getWrappedLines(mCtx, item.meal, mealTextMaxWidth);
    const rowHeight = Math.max(30, lines.length * 26) + 16;
    mealContentHeight += rowHeight;
    return { item, lines, rowHeight };
  });
  const mealBoxHeight = mealContentHeight + 20;

  y = mealBoxTop + mealBoxHeight + 48;

  // Top 3 Smart Swaps measurements
  y += 38; // section title
  const measuredSwaps = profile.swaps.slice(0, 3).map((swap) => {
    mCtx.font = '500 18px "Plus Jakarta Sans", system-ui, sans-serif';
    const fromLines = getWrappedLines(mCtx, `Instead of: ${swap.from}`, contentWidth);
    mCtx.font = '600 19px "Plus Jakarta Sans", system-ui, sans-serif';
    const toLines = getWrappedLines(mCtx, `Try: ${swap.to}`, contentWidth);

    const blockHeight = fromLines.length * 25 + 4 + toLines.length * 27 + 16;
    y += blockHeight;
    return { fromLines, toLines };
  });

  // Daily Habits measurements
  y += 20; // section spacing
  y += 38; // section title
  const habitLabelWidth = 180;
  const habitTextMaxWidth = contentWidth - habitLabelWidth;
  mCtx.font = '500 19px "Plus Jakarta Sans", system-ui, sans-serif';
  const measuredHabits = profile.habits.map((h) => {
    const lines = getWrappedLines(mCtx, h.habit, habitTextMaxWidth);
    const rowHeight = Math.max(28, lines.length * 27) + 14;
    y += rowHeight;
    return { habit: h, lines, rowHeight };
  });

  // Footer disclaimer measurements
  mCtx.font = '400 16px "Plus Jakarta Sans", system-ui, sans-serif';
  const footerText =
    'Educational wellness planning only — not medical advice or diagnosis. Consult a qualified gynecologist or registered dietitian. Saved locally via CyclePlate.';
  const footerLines = getWrappedLines(mCtx, footerText, contentWidth);
  const footerSectionHeight = 42 + footerLines.length * 22 + 56;

  const height = Math.max(1480, y + 36 + footerSectionHeight);

  // Pass 2: Draw on properly sized canvas
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // Warm Oat background
  ctx.fillStyle = '#FAF9F5';
  ctx.fillRect(0, 0, width, height);

  // Top sage accent bar
  ctx.fillStyle = '#3F6212';
  ctx.fillRect(0, 0, width, 16);

  // Outer card border
  ctx.strokeStyle = '#E2DFD5';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 52, width - 96, height - 104);

  let drawY = 112;

  // Brand header
  ctx.fillStyle = '#3F6212';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('CYCLEPLATE · POCKET WELLNESS ROUTINE CARD', marginX, drawY);

  drawY += 38;
  ctx.fillStyle = '#64748B';
  ctx.font = '500 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`${dietLabel}  ·  ${goalLabel}  ·  ${dayPlan.label}`, marginX, drawY);

  // Divider
  drawY += 28;
  ctx.strokeStyle = '#E5E2D9';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(marginX, drawY);
  ctx.lineTo(width - marginX, drawY);
  ctx.stroke();

  // Focus profile title
  drawY += 52;
  ctx.fillStyle = '#1E293B';
  ctx.font = '600 38px Georgia, serif';
  drawY = drawLines(ctx, titleLines, marginX, drawY, 46);

  drawY += 10;
  ctx.fillStyle = '#334155';
  ctx.font = '400 22px "Plus Jakarta Sans", system-ui, sans-serif';
  drawY = drawLines(ctx, priorityLines, marginX, drawY, 32);

  // Meal Plan Box
  drawY += 26;
  ctx.fillStyle = '#F3F1EA';
  ctx.fillRect(marginX, drawY, contentWidth, mealBoxHeight);
  ctx.strokeStyle = '#E2DFD5';
  ctx.strokeRect(marginX, drawY, contentWidth, mealBoxHeight);

  let mealY = drawY + 46;
  ctx.fillStyle = '#3F6212';
  ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`SAMPLE MEAL PLAN (${dayPlan.label.toUpperCase()})`, marginX + mealInnerPadX, mealY);
  mealY += 38;

  for (const row of measuredMeals) {
    ctx.fillStyle = '#C2410C';
    ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(row.item.slot, marginX + mealInnerPadX, mealY);

    ctx.fillStyle = '#1E293B';
    ctx.font = '500 19px "Plus Jakarta Sans", system-ui, sans-serif';
    drawLines(ctx, row.lines, marginX + mealTextXOffset, mealY, 26);

    mealY += row.rowHeight;
  }

  drawY = mealBoxTop + mealBoxHeight + 48;

  // Top 3 Smart Swaps
  ctx.fillStyle = '#1E293B';
  ctx.font = '600 26px Georgia, serif';
  ctx.fillText('Top 3 Smart Kitchen Swaps', marginX, drawY);
  drawY += 38;

  for (const swap of measuredSwaps) {
    ctx.fillStyle = '#64748B';
    ctx.font = '500 18px "Plus Jakarta Sans", system-ui, sans-serif';
    drawY = drawLines(ctx, swap.fromLines, marginX, drawY, 25);

    drawY += 4;
    ctx.fillStyle = '#3F6212';
    ctx.font = '600 19px "Plus Jakarta Sans", system-ui, sans-serif';
    drawY = drawLines(ctx, swap.toLines, marginX, drawY, 27);
    drawY += 16;
  }

  // Daily Habits
  drawY += 20;
  ctx.fillStyle = '#1E293B';
  ctx.font = '600 26px Georgia, serif';
  ctx.fillText('Daily Routine Anchors', marginX, drawY);
  drawY += 38;

  for (const row of measuredHabits) {
    ctx.fillStyle = '#C2410C';
    ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`${row.habit.period}:`, marginX, drawY);

    ctx.fillStyle = '#1E293B';
    ctx.font = '500 19px "Plus Jakarta Sans", system-ui, sans-serif';
    drawLines(ctx, row.lines, marginX + habitLabelWidth, drawY, 27);
    drawY += row.rowHeight;
  }

  // Footer disclaimer pinned cleanly near bottom
  const footerY = height - 48 - footerLines.length * 22 - 16;
  ctx.strokeStyle = '#E5E2D9';
  ctx.beginPath();
  ctx.moveTo(marginX, footerY - 26);
  ctx.lineTo(width - marginX, footerY - 26);
  ctx.stroke();

  ctx.fillStyle = '#64748B';
  ctx.font = '400 16px "Plus Jakarta Sans", system-ui, sans-serif';
  drawLines(ctx, footerLines, marginX, footerY, 22);

  // Export PNG reliably across desktop + mobile browsers
  const filename = `cycleplate-routine-day-${dayPlan.day}.png`;

  const blob: Blob | null = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png', 1.0)
  );

  if (blob) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    return 'downloaded';
  }

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return 'fallback';
}
