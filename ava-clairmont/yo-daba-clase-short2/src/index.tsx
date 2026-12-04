import React from "react";
import {Composition, registerRoot} from "remotion";
import {YoDabaClaseShort2} from "./short";

const Root: React.FC = () => (
  <Composition
    id="YoDabaClaseShort2"
    component={YoDabaClaseShort2}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={450}
  />
);
registerRoot(Root);
