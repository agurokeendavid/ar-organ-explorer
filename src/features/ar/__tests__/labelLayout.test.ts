import { LABEL_EDGE_INSET, LABEL_HALF_HEIGHT, LABEL_MIN_GAP, layoutLabels } from '../labelLayout';

describe('layoutLabels', () => {
  const W = 360;
  const H = 500;

  it('pins pills to the nearest stage edge and points the leader at the anchor', () => {
    const [left, right] = layoutLabels(
      [
        { key: 'L', anchor: { x: 100, y: 200 } },
        { key: 'R', anchor: { x: 300, y: 200 } },
      ],
      W,
      H,
    );
    expect(left.side).toBe('left');
    expect(left.line.x).toBe(LABEL_EDGE_INSET);
    expect(right.side).toBe('right');
    expect(right.line.x).toBe(W - LABEL_EDGE_INSET);
    // Leader end = start + length·(cos, sin) lands on the anchor.
    for (const p of [left, right]) {
      expect(p.line.x + p.line.length * Math.cos(p.line.angleRad)).toBeCloseTo(p.anchor.x, 6);
      expect(p.line.y + p.line.length * Math.sin(p.line.angleRad)).toBeCloseTo(p.anchor.y, 6);
    }
  });

  it('spaces same-side labels apart even when anchors coincide', () => {
    const out = layoutLabels(
      [
        { key: 'a', anchor: { x: 50, y: 200 } },
        { key: 'b', anchor: { x: 60, y: 202 } },
        { key: 'c', anchor: { x: 70, y: 204 } },
      ],
      W,
      H,
    );
    const ys = out.map(p => p.pillY).sort((a, b) => a - b);
    expect(ys[1] - ys[0]).toBeGreaterThanOrEqual(LABEL_MIN_GAP);
    expect(ys[2] - ys[1]).toBeGreaterThanOrEqual(LABEL_MIN_GAP);
  });

  it('keeps pills inside the stage vertically', () => {
    const out = layoutLabels(
      [
        { key: 'a', anchor: { x: 50, y: H - 2 } },
        { key: 'b', anchor: { x: 50, y: H - 1 } },
        { key: 'c', anchor: { x: 50, y: -10 } },
      ],
      W,
      H,
    );
    for (const p of out) {
      expect(p.pillY).toBeGreaterThanOrEqual(LABEL_HALF_HEIGHT);
      expect(p.pillY).toBeLessThanOrEqual(H - LABEL_HALF_HEIGHT);
    }
  });
});
