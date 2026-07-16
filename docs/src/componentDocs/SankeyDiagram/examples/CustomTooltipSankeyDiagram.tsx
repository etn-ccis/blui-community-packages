import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { CustomTooltipSankeyDiagramExample } from "./CustomTooltipSankeyDiagramExample";

const codeSnippet = `import { SankeyDiagram, LayoutNode, LayoutFlow } from '@blui-community/bl-charts-components';

// Minimal sub-components for node and flow hover states.
// They receive the pre-computed viewport-safe position from the context
// and are responsible for their own sizing, background, and layout.

const NodeTooltipContent = ({ node, position }) => (
    <Box
        sx={{
            position: 'fixed',
            left: position.left,
            top: position.top,
            pointerEvents: 'none',
            zIndex: 9999,
            minWidth: 220,
            bgcolor: 'background.paper',
            border: \`2px solid \${node.color}\`,
            borderRadius: '6px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            p: '12px 16px',
        }}
    >
        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: node.color }}>
            {node.label}
        </Typography>
        <Divider sx={{ my: 1 }} />
        <Row label="Energy" value={node.value} unit="kWh" />
        {node.secondaryValue !== undefined && (
            <Row label="CO₂" value={node.secondaryValue} unit="kg CO₂e" />
        )}
    </Box>
);

const FlowTooltipContent = ({ flow, position }) => (
    <Box
        sx={{
            position: 'fixed',
            left: position.left,
            top: position.top,
            pointerEvents: 'none',
            zIndex: 9999,
            minWidth: 240,
            bgcolor: 'background.paper',
            border: '1px dashed divider',
            borderRadius: '6px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            p: '12px 16px',
        }}
    >
        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            {flow.source.label} → {flow.target.label}
        </Typography>
        <Divider sx={{ my: 1 }} />
        <Row label="Energy transferred" value={flow.value} unit="kWh" />
        {flow.secondaryValue !== undefined && (
            <Row label="CO₂ footprint" value={flow.secondaryValue} unit="kg CO₂e" />
        )}
        {/* Derived metric — only possible with a custom tooltip */}
        {flow.secondaryValue !== undefined && flow.value > 0 && (
            <Row
                label="Carbon intensity"
                value={Math.round((flow.secondaryValue / flow.value) * 1000) / 1000}
                unit="kg/kWh"
            />
        )}
    </Box>
);

<SankeyDiagram
    nodes={nodes}
    flow={flows}
    showLabels
    primaryValueLabel="Energy"
    primaryValueUnit="kWh"
    secondaryValueLabel="CO₂"
    secondaryValueUnit="kg CO₂e"
    tooltipContent={(ctx) =>
        ctx.type === 'node' ? (
            <NodeTooltipContent node={ctx.node} position={ctx.position} />
        ) : (
            <FlowTooltipContent flow={ctx.flow} position={ctx.position} />
        )
    }
/>`;

export const CustomTooltipSankeyDiagram = (): JSX.Element => (
  <Box>
    <CustomTooltipSankeyDiagramExample />
    <Box sx={{ pb: 2 }}>
      The <b>tooltipContent</b> render prop gives complete control over the
      hover tooltip. When provided, the component renders{" "}
      <em>only what you return</em> — no wrapper, no fixed dimensions. The
      context object is a discriminated union:{" "}
      <code>{"{ type: 'node', node, position }"}</code> when hovering a node and{" "}
      <code>{"{ type: 'flow', flow, position }"}</code> when hovering a flow
      band. The pre-computed <code>position</code> object holds viewport-safe{" "}
      <code>left</code> and <code>top</code> coordinates you can apply directly
      to a <code>position: fixed</code> element. Because you own the full
      render, you can show derived metrics (e.g. carbon intensity), apply
      brand-specific styling, or render completely different content for node
      vs. flow hovers.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="82-92" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/SankeyDiagram/examples/CustomTooltipSankeyDiagramExample.tsx"
    />
  </Box>
);
