import React from "react";
import { ExampleShowcase } from "../../../shared";
import { ChannelValue } from "@brightlayer-ui/react-components";

export const ChannelValueWithIconExample = (): JSX.Element => (
  <ExampleShowcase sx={{ display: "flex", justifyContent: "center" }}>
    <ChannelValue
      value="123"
      units="hz"
      placeholder="N/A"
      onPointerEnterCapture={() => console.log()}
      onPointerLeaveCapture={() => console.log()}
    />
  </ExampleShowcase>
);
