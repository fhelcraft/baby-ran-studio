import React from "react";
import { registerRoot, Still } from "remotion";
import { PostGC, PostIngay, PostResolution } from "./Posts2";

registerRoot(() => (
  <>
    <Still id="PostResolution" component={PostResolution} width={1080} height={1350} />
    <Still id="PostGC" component={PostGC} width={1080} height={1350} />
    <Still id="PostIngay" component={PostIngay} width={1080} height={1350} />
  </>
));
