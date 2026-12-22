const canvas = document.getElementById("flagCanvas");
const ctx = canvas.getContext("2d");

// Draw a filled polygon from an array of [x, y] vertices.
function drawPolygon(points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();

    ctx.moveTo(points[0][0], points[0][1]);

    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
    }

    ctx.closePath();
    ctx.fill();
}

// Draw a regular five-pointed star centered at (cx, cy).
function drawStar(cx, cy, outerRadius, innerRadius, color, points = 5) {
    ctx.fillStyle = color;
    ctx.beginPath();

    for (let i = 0; i < points * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = -Math.PI / 2 + (i * Math.PI) / points;

        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.closePath();
    ctx.fill();
}

// Draw a crescent opening toward the right using two intersecting circular arcs.
function drawCrescent(outerCx, cy, outerRadius, innerCx, innerRadius, color) {
    const d = innerCx - outerCx;
    const tipX = outerCx + (outerRadius * outerRadius - innerRadius * innerRadius + d * d) / (2 * d);
    const tipDy = Math.sqrt(outerRadius * outerRadius - (tipX - outerCx) * (tipX - outerCx));

    const outerTopAngle = Math.atan2(-tipDy, tipX - outerCx);
    const outerBottomAngle = Math.atan2(tipDy, tipX - outerCx);
    const innerBottomAngle = Math.atan2(tipDy, tipX - innerCx);
    const innerTopAngle = Math.atan2(-tipDy, tipX - innerCx);

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(outerCx, cy, outerRadius, outerTopAngle, outerBottomAngle, true);
    ctx.arc(innerCx, cy, innerRadius, innerBottomAngle, innerTopAngle, false);
    ctx.closePath();
    ctx.fill();
}

function drawComorosFlag() {
    // Official proportions: 3:5 (60 x 36 construction grid).
    const W = 1200;
    const H = 720;
    const unit = W / 60;

    canvas.width = W;
    canvas.height = H;

    const YELLOW = "#FFD100";
    const WHITE = "#FFFFFF";
    const RED = "#EF3340";
    const BLUE = "#003DA5";
    const GREEN = "#009639";

    // 1. Four equal horizontal stripes (each 9 units tall).
    const stripeColors = [YELLOW, WHITE, RED, BLUE];
    const stripeHeight = 9 * unit;

    for (let i = 0; i < stripeColors.length; i++) {
        ctx.fillStyle = stripeColors[i];
        ctx.fillRect(0, i * stripeHeight, W, stripeHeight);
    }

    // 2. Green hoist triangle extending to the horizontal center of the flag.
    drawPolygon([
        [0, 0],
        [W / 2, H / 2],
        [0, H]
    ], GREEN);

    // 3. White crescent centered vertically inside the green triangle, opening right.
    drawCrescent(
        13.5 * unit,
        18 * unit,
        8.25 * unit,
        14.79 * unit,
        8.5 * unit,
        WHITE
    );

    // 4. Four white five-pointed stars aligned vertically between the crescent tips.
    const starCount = 4;
    const starX = 12.52 * unit;
    const firstStarY = 12.5 * unit;
    const starSpacing = 3.75 * unit;
    const starOuterRadius = 1.75 * unit;
    const starInnerRadius = starOuterRadius * 0.382;

    for (let i = 0; i < starCount; i++) {
        const y = firstStarY + i * starSpacing;
        drawStar(starX, y, starOuterRadius, starInnerRadius, WHITE, 5);
    }
}

drawComorosFlag();
