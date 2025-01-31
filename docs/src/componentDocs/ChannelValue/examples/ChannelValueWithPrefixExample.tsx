import React from "react";
import { ExampleShowcase } from "../../../shared";
import { ChannelValue } from "@brightlayer-ui/react-components";

export const ChannelValueWithPrefixExample = (): JSX.Element => (
  <ExampleShowcase sx={{ display: "flex", justifyContent: "center" }}>
    <ChannelValue
      value="12"
      units="$"
      prefix
      placeholder="N/A"
      onPointerEnterCapture={() => console.log()}
      onPointerLeaveCapture={() => console.log()}
    />
  </ExampleShowcase>
);
