import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const NODE_R = 40;
const MILESTONE_R = 10;
const H_SPACING = 200;
const V_OFFSET = 80;

export default function RoadmapD3({ phases, progressMap, onPhaseSelect, onMilestoneToggle }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!phases?.length || !svgRef.current) return;

    const container = svgRef.current.parentElement;
    const W = container.clientWidth || 800;
    const H = container.clientHeight || 400;

    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3.select(svgRef.current)
      .attr('width', W)
      .attr('height', H)
      .attr('viewBox', `0 0 ${W} ${H}`);

    const g = svg.append('g');

    // Zoom + pan
    svg.call(
      d3.zoom()
        .scaleExtent([0.4, 2.5])
        .translateExtent([[-200, -200], [W + 200, H + 200]])
        .on('zoom', (event) => g.attr('transform', event.transform))
    );

    const isMobile = W < 768;
    const cx = isMobile ? W / 2 : 80;
    const cy = isMobile ? 80 : H / 2;

    const phaseNodes = phases.map((p, i) => ({
      ...p,
      x: isMobile ? cx : cx + i * H_SPACING,
      y: isMobile ? cy + i * H_SPACING : cy,
    }));

    // Draw connecting paths
    for (let i = 0; i < phaseNodes.length - 1; i++) {
      const from = phaseNodes[i];
      const to = phaseNodes[i + 1];
      const completed = from.milestones?.every((_, mi) => progressMap[`${from.phase_number}_${mi}`]);

      g.append('line')
        .attr('x1', from.x)
        .attr('y1', from.y)
        .attr('x2', to.x)
        .attr('y2', to.y)
        .attr('stroke', completed ? '#00D4AA' : '#3A3A4A')
        .attr('stroke-width', 3)
        .attr('stroke-dasharray', '8 4')
        .style('opacity', 0)
        .transition()
        .delay(i * 150)
        .duration(600)
        .style('opacity', 1);
    }

    // Draw milestone sub-nodes
    phaseNodes.forEach((phase) => {
      phase.milestones?.forEach((milestone, mi) => {
        const angle = (mi / Math.max(phase.milestones.length, 1)) * Math.PI + (isMobile ? 0 : Math.PI / 2);
        const mx = phase.x + Math.cos(angle) * V_OFFSET;
        const my = phase.y + Math.sin(angle) * V_OFFSET;
        const done = progressMap[`${phase.phase_number}_${mi}`];

        g.append('line')
          .attr('x1', phase.x).attr('y1', phase.y)
          .attr('x2', mx).attr('y2', my)
          .attr('stroke', done ? '#00D4AA' : '#3A3A4A')
          .attr('stroke-width', 1.5)
          .style('opacity', 0.5);

        g.append('circle')
          .attr('cx', mx).attr('cy', my)
          .attr('r', MILESTONE_R)
          .attr('fill', done ? '#00D4AA' : '#1A1A24')
          .attr('stroke', done ? '#00D4AA' : '#5C6FFF')
          .attr('stroke-width', 1.5)
          .style('cursor', 'pointer')
          .on('click', (event) => {
            event.stopPropagation();
            onMilestoneToggle(phase.phase_number, mi);
          })
          .append('title').text(milestone);
      });
    });

    // Draw phase nodes
    phaseNodes.forEach((phase, i) => {
      const allDone = phase.milestones?.length > 0 &&
        phase.milestones.every((_, mi) => progressMap[`${phase.phase_number}_${mi}`]);

      const nodeG = g.append('g')
        .style('cursor', 'pointer')
        .on('click', () => onPhaseSelect(phase));

      // Outer glow ring
      nodeG.append('circle')
        .attr('cx', phase.x).attr('cy', phase.y)
        .attr('r', NODE_R + 8)
        .attr('fill', 'none')
        .attr('stroke', allDone ? '#00D4AA' : '#5C6FFF')
        .attr('stroke-width', 1)
        .style('opacity', 0.25);

      // Main node
      nodeG.append('circle')
        .attr('cx', phase.x).attr('cy', phase.y)
        .attr('r', 0)
        .attr('fill', allDone ? 'rgba(0, 212, 170, 0.15)' : 'rgba(92, 111, 255, 0.12)')
        .attr('stroke', allDone ? '#00D4AA' : '#5C6FFF')
        .attr('stroke-width', 2.5)
        .transition()
        .delay(i * 150)
        .duration(500)
        .ease(d3.easeBackOut)
        .attr('r', NODE_R);

      // Phase number
      nodeG.append('text')
        .attr('x', phase.x).attr('y', phase.y - 6)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('fill', allDone ? '#00D4AA' : '#5C6FFF')
        .attr('font-family', 'Syne, sans-serif')
        .attr('font-weight', 700)
        .attr('font-size', 18)
        .style('opacity', 0)
        .text(phase.phase_number)
        .transition().delay(i * 150 + 300).duration(300).style('opacity', 1);

      // Phase name label
      const labelY = isMobile ? phase.y + NODE_R + 20 : phase.y + NODE_R + 20;
      nodeG.append('text')
        .attr('x', phase.x).attr('y', labelY)
        .attr('text-anchor', 'middle')
        .attr('fill', '#A89FFF')
        .attr('font-family', 'DM Sans, sans-serif')
        .attr('font-size', 11)
        .attr('font-weight', 600)
        .style('opacity', 0)
        .text(phase.phase_name)
        .transition().delay(i * 150 + 300).duration(300).style('opacity', 1);

      // Hover effects
      nodeG.on('mouseenter', function () {
        d3.select(this).select('circle:last-of-type').attr('r', NODE_R + 4);
      }).on('mouseleave', function () {
        d3.select(this).select('circle:last-of-type').attr('r', NODE_R);
      });
    });
  }, [phases, progressMap]);

  return (
    <svg
      ref={svgRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
}
