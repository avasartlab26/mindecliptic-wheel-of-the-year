import React from "react";
import {Composition, registerRoot} from "remotion";
import {YoDabaClaseFinal7s} from "./short";

const Root: React.FC = () => (
  <Composition
    id="YoDabaClaseFinal7s"
    component={YoDabaClaseFinal7s}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={210}
  />
);
registerRoot(Root);
