import React from 'react';
import {Composition} from 'remotion';
import {MapIjazah} from './MapIjazah';
export const Root: React.FC = () => (
  <Composition id="MapIjazah" component={MapIjazah} durationInFrames={168} fps={30} width={1080} height={1080} />
);
