import React from 'react';
import {Composition} from 'remotion';
import {ConectameElAlma} from './ConectameElAlma';
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './timeline';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ConectameElAlma"
      component={ConectameElAlma}
      durationInFrames={VIDEO_DURATION_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
